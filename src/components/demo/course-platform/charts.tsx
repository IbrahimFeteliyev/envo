"use client";

import { useId, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import clsx from "clsx";
import s from "./course.module.css";

interface Series {
  name: string;
  color: string;
  dashed?: boolean;
}

/**
 * Hand-made line/area chart (one shared % axis). The SVG stretches to the box;
 * strokes keep their width via `vector-effect`, labels and markers are HTML so they never distort.
 * Hover / focus + arrow keys move a crosshair with a tooltip listing every series.
 */
export function LineChart({
  points,
  series,
  min = 40,
  max = 100,
  ticks = [40, 60, 80, 100],
  unit = "%",
  label,
  height,
}: {
  points: { label: string; values: number[] }[];
  series: Series[];
  min?: number;
  max?: number;
  ticks?: number[];
  unit?: string;
  label: string;
  height?: number;
}) {
  const rawId = useId();
  const gradId = `g${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [active, setActive] = useState<number | null>(null);
  const n = points.length;
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100);
  const y = (v: number) => (1 - (Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100;
  const path = (si: number) => points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(2)},${y(p.values[si]).toFixed(2)}`).join(" ");
  const last = n - 1;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - r.left) / Math.max(1, r.width);
    setActive(Math.max(0, Math.min(last, Math.round(ratio * last))));
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActive((cur) => {
        const base = cur ?? last;
        return Math.max(0, Math.min(last, base + (e.key === "ArrowRight" ? 1 : -1)));
      });
    }
    if (e.key === "Escape") setActive(null);
  };

  const summary = `${label}: ${points.map((p) => `${p.label} ${series.map((sr, si) => `${sr.name} ${p.values[si]}${unit}`).join(", ")}`).join("; ")}`;

  return (
    <div className={s.chart}>
      <div className={s.chartPlot} style={height ? { height } : undefined}>
        {ticks.map((t) => (
          <span key={t} className={s.yTick} style={{ top: `${y(t)}%` }} aria-hidden="true">
            {t}
            {unit}
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={series[0].color} stopOpacity="0.16" />
              <stop offset="100%" stopColor={series[0].color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <line key={t} x1="0" x2="100" y1={y(t)} y2={y(t)} className={s.gridLine} vectorEffect="non-scaling-stroke" />
          ))}
          {n > 1 && <path d={`${path(0)} L100,100 L0,100 Z`} fill={`url(#${gradId})`} />}
          {series.map((sr, si) => (
            <path
              key={sr.name}
              d={path(si)}
              fill="none"
              stroke={sr.color}
              strokeWidth={si === 0 ? 2.5 : 2}
              strokeDasharray={sr.dashed ? "5 5" : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {/* Direct label on the latest value of the primary series. */}
        {active === null && n > 0 && (
          <>
            <span className={s.marker} style={{ left: `${x(last)}%`, top: `${y(points[last].values[0])}%` }} />
            <span className={s.directLabel} style={{ left: `${x(last)}%`, top: `${y(points[last].values[0])}%` }}>
              {points[last].values[0]}
              {unit}
            </span>
          </>
        )}
        {active !== null && (
          <>
            <span className={s.crosshair} style={{ left: `${x(active)}%` }} />
            {series.map((sr, si) => (
              <span key={sr.name} className={clsx(s.marker, si > 0 && s.markerAlt)} style={{ left: `${x(active)}%`, top: `${y(points[active].values[si])}%` }} />
            ))}
            <div className={s.tip} style={{ left: `clamp(60px, ${x(active)}%, calc(100% - 60px))` }} role="status">
              <span>{points[active].label}</span>
              {series.map((sr, si) => (
                <div key={sr.name}>
                  <strong>
                    {points[active].values[si]}
                    {unit}
                  </strong>
                  <i className={clsx(s.legendLine, sr.dashed && s.legendDash)} style={{ borderColor: sr.color }} />
                  {sr.name}
                </div>
              ))}
            </div>
          </>
        )}
        <div
          className={s.hit}
          style={{ left: 0, right: 0 }}
          tabIndex={0}
          role="img"
          aria-label={summary}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive(last)}
          onBlur={() => setActive(null)}
          onKeyDown={onKey}
        />
      </div>
      <div className={s.xTicks} aria-hidden="true">
        {points.map((p) => (
          <span key={p.label}>{p.label}</span>
        ))}
      </div>
    </div>
  );
}

/** Horizontal bars with direct value labels. */
export function BarList({ rows, label, max: fixedMax }: { rows: { label: string; value: number; display?: string }[]; label: string; max?: number }) {
  const max = fixedMax ?? Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className={s.bars} role="list" aria-label={label}>
      {rows.map((r) => (
        <div key={r.label} className={s.barRow} role="listitem" aria-label={`${r.label}: ${r.display ?? r.value}`}>
          <span>{r.label}</span>
          <span className={s.barTrack} aria-hidden="true">
            <i style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
          <strong aria-hidden="true">{r.display ?? r.value}</strong>
        </div>
      ))}
    </div>
  );
}

export function ScoreRing({ percent, value, sub, color = "#1d7f5c" }: { percent: number; value: string; sub: string; color?: string }) {
  return (
    <div className={s.ring} style={{ background: `conic-gradient(${color} ${Math.max(0, Math.min(100, percent))}%, #edf1ea 0)` }}>
      <div>
        <strong>{value}</strong>
        <span>{sub}</span>
      </div>
    </div>
  );
}
