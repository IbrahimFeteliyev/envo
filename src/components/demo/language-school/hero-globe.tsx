"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { globeCities, greetings } from "./data";
import { s } from "./styles";

const MERIDIANS = 9;
/** Latitude rings: sin and cos of -60°, -30°, 0°, 30°, 60°. */
const PARALLELS = [
  [-0.866, 0.5],
  [-0.5, 0.866],
  [0, 1],
  [0.5, 0.866],
  [0.866, 0.5],
];

/**
 * Pure-CSS 3D globe: a wireframe sphere spinning on its axis, city markers on
 * its surface and greetings orbiting on a tilted ring (they stay facing the
 * viewer). The whole scene tilts toward the pointer. `children` are flat cards
 * layered on top (speech bubble, level check). Decorative: aria-hidden.
 */
export function HeroGlobe({ children }: { children?: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--ls-px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--ls-py", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={stage} className={s.globeStage}>
      <div className={s.globeScene} aria-hidden="true">
        <div className={s.globeTilt}>
          <span className={s.globeHalo} />
          <span className={s.globeShadow} />
          <span className={s.globeSphere} />
          <div className={s.globeWire}>
            {Array.from({ length: MERIDIANS }).map((_, i) => (
              <span key={`m${i}`} className={s.meridian} style={{ "--ls-m": `${(180 / MERIDIANS) * i}deg` } as CSSProperties} />
            ))}
            {PARALLELS.map(([sin, cos]) => (
              <span key={`p${sin}`} className={s.parallel} style={{ "--ls-sin": sin, "--ls-cos": cos } as CSSProperties} />
            ))}
            {globeCities.map(([lng, lat], i) => (
              <span
                key={`c${i}`}
                className={s.globeCity}
                style={{ "--ls-lng": `${lng}deg`, "--ls-lat": `${lat}deg`, "--ls-delay": `${i * -0.6}s` } as CSSProperties}
              />
            ))}
          </div>
          <span className={s.globeGloss} />

          <div className={s.orbit}>
            <span className={s.orbitPath} />
            <div className={s.orbitSpin}>
              {greetings.map((g, i) => (
                <div key={g.code} className={s.orbitItem} style={{ "--ls-a": `${(360 / greetings.length) * i}deg` } as CSSProperties}>
                  <span className={s.greeting} style={{ "--ls-g": g.color } as CSSProperties}>
                    <b className={s.greetingCode}>{g.code}</b>
                    {g.word}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${s.orbit} ${s.orbitInner}`}>
            <span className={s.orbitPath} />
            <div className={`${s.orbitSpin} ${s.orbitSpinFast}`}>
              <div className={s.orbitItem} style={{ "--ls-a": "0deg" } as CSSProperties}>
                <span className={s.moon} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
