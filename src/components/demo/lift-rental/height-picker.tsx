"use client";

import { ArrowRight, Check } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { fill } from "./content";
import { s } from "./styles";
import { useOrder } from "./order-context";

export type PickerItem = {
  height: number;
  floors: number;
  tagline: string;
  uses: string[];
};

type Labels = {
  group: string;
  reachBefore: string;
  reachUnit: string;
  reachAfter: string;
  idealFor: string;
  order: string;
  fleetLink: string;
  sceneLabel: string;
  unit: string;
};

// Scene geometry (SVG units). Ground at y=500, ~6.43 px per metre.
const G = 500;
const S = 450 / 70;
const FLOOR_M = 3;
const FLOORS = 22;
const PIVOT = { x: 150, y: 468 };
const BASKET_X = 258;
const BUILDING = { x: 300, w: 180 };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useTweened(target: number, duration = 950) {
  const [value, setValue] = useState(target);
  const from = useRef(target);

  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
    const t0 = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = ms ? Math.min(1, (now - t0) / ms) : 1;
      const v = start + (target - start) * ease(t);
      from.current = v;
      setValue(v);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

export function HeightPicker({ items, labels, initial }: { items: PickerItem[]; labels: Labels; initial: number }) {
  const [selected, setSelected] = useState(initial);
  const { pick } = useOrder();
  const name = useId();
  const h = useTweened(selected);
  const item = items.find((i) => i.height === selected) ?? items[0];

  const lineY = G - h * S;
  const floorY = lineY + 2 * S; // basket floor ≈ 2 m below working height
  const dx = BASKET_X - PIVOT.x;
  const dy = floorY - PIVOT.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const baseLen = Math.min(len, 150);
  const reachedFloor = Math.floor(h / FLOOR_M);
  const sceneLabel = fill(labels.sceneLabel, item.height).replaceAll("{n}", String(item.floors));

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div className="relative">
        <svg viewBox="0 40 520 480" className="w-full" role="img" aria-label={sceneLabel}>
          {/* Ruler */}
          <g stroke="rgb(18 18 20 / 0.29)" fontSize="11" fill="rgb(18 18 20 / 0.52)">
            <line x1="40" x2="40" y1={G} y2={G - 70 * S} />
            {Array.from({ length: 8 }, (_, i) => i * 10).map((m) => (
              <g key={m}>
                <line x1="34" x2="40" y1={G - m * S} y2={G - m * S} />
                <text x="28" y={G - m * S + 4} textAnchor="end" stroke="none" className="tabular-nums">
                  {m}
                </text>
              </g>
            ))}
          </g>

          {/* Building */}
          <rect x={BUILDING.x} y={G - FLOORS * FLOOR_M * S} width={BUILDING.w} height={FLOORS * FLOOR_M * S} fill="#ffffff" stroke="rgb(18 18 20 / 0.23)" />
          {Array.from({ length: FLOORS }, (_, f) => {
            const y = G - (f + 1) * FLOOR_M * S;
            const lit = f < reachedFloor;
            return (
              <g key={f}>
                {Array.from({ length: 5 }, (_, c) => (
                  <rect
                    key={c}
                    x={BUILDING.x + 14 + c * 32}
                    y={y + 5}
                    width="20"
                    height={FLOOR_M * S - 10}
                    rx="1"
                    fill={lit ? "#e8b53a" : "#121214"}
                    fillOpacity={lit ? (f === reachedFloor - 1 ? 0.75 : 0.16) : 0.05}
                    style={{ transition: "fill-opacity 400ms ease, fill 400ms ease" }}
                  />
                ))}
              </g>
            );
          })}

          {/* Ground */}
          <line x1="20" x2="510" y1={G} y2={G} stroke="rgb(18 18 20 / 0.40)" />

          {/* Height line */}
          <g>
            <line x1="40" x2={BUILDING.x + BUILDING.w} y1={lineY} y2={lineY} stroke="#c8941c" strokeDasharray="4 5" />
            <rect x="44" y={lineY - 26} width="64" height="22" rx="11" fill="#e8b53a" />
            <text x="76" y={lineY - 11} textAnchor="middle" fontSize="12" fontWeight="600" fill="#0a0a0b" className="tabular-nums">
              {Math.round(h)} {labels.unit}
            </text>
          </g>

          {/* Truck */}
          <g stroke="#121214" strokeWidth="1.4" strokeLinejoin="round" fill="#ffffff">
            <path d="M120 488 L114 498 M270 488 L276 498" fill="none" strokeOpacity="0.6" />
            <rect x="104" y="474" width="186" height="13" rx="2" />
            <path d="M246 474 V444 Q246 438 252 438 H270 Q277 438 281 445 L290 462 V474 Z" />
            <rect x="126" y="462" width="46" height="12" rx="2" />
            {[136, 166, 266].map((cx) => (
              <circle key={cx} cx={cx} cy="488" r="11" />
            ))}
          </g>

          {/* Boom */}
          <g strokeLinecap="round">
            <line x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x + ux * len} y2={PIVOT.y + uy * len} stroke="#c8941c" strokeWidth="6" />
            <line x1={PIVOT.x - ux * 10} y1={PIVOT.y - uy * 10} x2={PIVOT.x + ux * baseLen} y2={PIVOT.y + uy * baseLen} stroke="#121214" strokeWidth="11" />
            <line x1={PIVOT.x - ux * 10} y1={PIVOT.y - uy * 10} x2={PIVOT.x + ux * baseLen} y2={PIVOT.y + uy * baseLen} stroke="#ffffff" strokeWidth="7" />
            <circle cx={PIVOT.x} cy={PIVOT.y} r="6" fill="#ffffff" stroke="#121214" strokeWidth="1.4" />
          </g>

          {/* Basket */}
          <g transform={`translate(${BASKET_X} ${floorY})`}>
            <rect x="-8" y="-20" width="38" height="20" rx="2" fill="#ffffff" stroke="#c8941c" strokeWidth="1.6" />
            <path d="M-8 -12 H30 M6 -20 V0 M18 -20 V0" stroke="#c8941c" strokeOpacity="0.55" />
            <circle cx="10" cy="-27" r="4" fill="#121214" />
          </g>
        </svg>
      </div>

      <div>
        <fieldset>
          <legend className="sr-only">{labels.group}</legend>
          <div className="flex flex-wrap gap-2">
            {items.map((i) => {
              const active = i.height === selected;
              return (
                <label
                  key={i.height}
                  className={`${s.display} relative min-w-16 cursor-pointer rounded-full border px-4 py-2.5 text-center text-sm font-semibold tabular-nums transition-all duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--lr-gold-3) ${
                    active
                      ? "border-(--lr-gold) bg-(--lr-gold) text-(--lr-ink)"
                      : "border-(--lr-ink)/15 text-(--lr-ink)/80 hover:border-(--lr-ink)/40 hover:text-(--lr-ink)"
                  }`}
                >
                  <input
                    type="radio"
                    name={name}
                    value={i.height}
                    checked={active}
                    onChange={() => setSelected(i.height)}
                    className="sr-only"
                  />
                  {i.height} {labels.unit}
                </label>
              );
            })}
          </div>
        </fieldset>
        <p className="sr-only" aria-live="polite">
          {sceneLabel}
        </p>

        <div key={item.height} className={`${s.rise} mt-10`}>
          <p className={`${s.display} text-7xl font-semibold tracking-tight text-(--lr-ink) tabular-nums md:text-8xl`}>
            {item.height}
            <span className="ml-1 text-3xl text-(--lr-gold-3) md:text-4xl">{labels.unit}</span>
          </p>
          <p className="mt-3 text-lg text-(--lr-ink)/90">
            <span className="text-(--lr-smoke)">{labels.reachBefore}</span>{" "}
            <span className="font-semibold text-(--lr-gold-3)">
              {item.floors} {labels.reachUnit}
            </span>
            {labels.reachAfter ? ` ${labels.reachAfter}` : ""}
          </p>
          <p className="mt-1 text-(--lr-smoke)">{item.tagline}</p>

          <p className="mt-8 text-xs font-medium tracking-[0.2em] text-(--lr-smoke) uppercase">{labels.idealFor}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {item.uses.map((u) => (
              <li key={u} className="flex items-start gap-2.5 text-sm text-(--lr-ink)/85">
                <Check className="mt-0.5 size-4 shrink-0 text-(--lr-gold-3)" aria-hidden="true" />
                {u}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#order"
              onClick={() => pick(item.height)}
              className="inline-flex items-center gap-2.5 rounded-full bg-(--lr-gold) px-6 py-3.5 text-sm font-semibold text-(--lr-ink) transition hover:bg-(--lr-gold-2)"
            >
              {fill(labels.order, item.height)}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#fleet"
              className="group inline-flex items-center gap-2 rounded-full border border-(--lr-ink)/15 px-6 py-3.5 text-sm font-medium text-(--lr-ink) transition hover:border-(--lr-ink)/40"
            >
              {labels.fleetLink}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
