"use client";

import { clsx } from "clsx";
import { m, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useDemo } from "./demo-context";
import { s } from "./styles";

const AUTOPLAY = 5200;
const spring = { type: "spring", stiffness: 170, damping: 24, mass: 0.9 } as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Position of every slide relative to the active one (−2…+2 visible), wide or narrow layout. */
function pose(offset: number, narrow: boolean) {
  const d = Math.abs(offset);
  const dir = Math.sign(offset);
  if (d === 0) return { x: "0%", rotateY: 0, scale: 1, z: 0, opacity: 1, zIndex: 10 };
  if (d === 1)
    return {
      x: `${dir * (narrow ? 86 : 66)}%`,
      rotateY: -dir * (narrow ? 16 : 32),
      scale: 0.84,
      z: -140,
      opacity: narrow ? 0.7 : 0.92,
      zIndex: 9,
    };
  if (d === 2)
    return {
      x: `${dir * (narrow ? 150 : 122)}%`,
      rotateY: -dir * 42,
      scale: 0.7,
      z: -300,
      opacity: narrow ? 0 : 0.5,
      zIndex: 8,
    };
  return { x: `${dir * 170}%`, rotateY: -dir * 50, scale: 0.6, z: -400, opacity: 0, zIndex: 7 };
}

/**
 * 3D coverflow of course cards (rendered on the server and passed as children).
 * Auto-advances while visible, pauses on hover/focus/drag; arrows, dots,
 * keyboard (← →) and swipe all work. Side cards are inert; clicking one brings it forward.
 */
export function CourseCarousel({ heading, titles, children }: { heading: ReactNode; titles: string[]; children: ReactNode }) {
  const { copy } = useDemo();
  const t = copy.courses;
  const slides = Children.toArray(children);
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [reduced, setReduced] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const inView = useInView(track, { amount: 0.35 });
  const running = inView && !paused && !reduced;

  useEffect(() => {
    const narrowQuery = window.matchMedia("(max-width: 760px)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setNarrow(narrowQuery.matches);
      setReduced(reduceQuery.matches);
    };
    update();
    narrowQuery.addEventListener("change", update);
    return () => narrowQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % count), AUTOPLAY);
    return () => clearTimeout(id);
  }, [active, running, count]);

  const go = (delta: number) => setActive((i) => (i + delta + count) % count);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    }
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    drag.current = { x: e.clientX, id: e.pointerId };
    setPaused(true);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    drag.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
    if (e.pointerType !== "mouse") setPaused(false);
  }

  const offsetOf = (i: number) => {
    let o = i - active;
    if (o > count / 2) o -= count;
    if (o < -count / 2) o += count;
    return o;
  };

  return (
    <>
      <div className={s.sectionTop}>
        {heading}
        <div className={s.controlsGroup}>
          <a href="#contact" className={s.helpLink}>
            {t.help} <ArrowRight size={15} aria-hidden="true" />
          </a>
          <div className={s.carouselControls}>
            <button type="button" className={s.iconButton} onClick={() => go(-1)} aria-label={t.prev} aria-controls="ls-course-track">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={s.iconButton} onClick={() => go(1)} aria-label={t.next} aria-controls="ls-course-track">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        id="ls-course-track"
        ref={track}
        className={s.track}
        tabIndex={0}
        role="region"
        aria-roledescription={t.roleDescription}
        aria-label={t.trackLabel}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <span className={s.trackGlow} aria-hidden="true" />
        {slides.map((slide, i) => {
          const offset = offsetOf(i);
          const isActive = offset === 0;
          return (
            <m.div
              key={i}
              className={clsx(s.slide, isActive && s.slideActive)}
              initial={false}
              animate={pose(offset, narrow)}
              transition={reduced ? { duration: 0 } : spring}
              aria-hidden={!isActive || undefined}
            >
              <div className={s.slideInner} inert={!isActive}>
                {slide}
              </div>
              {!isActive && Math.abs(offset) <= 2 && (
                <button type="button" tabIndex={-1} className={s.slideSelect} aria-label={titles[i]} onClick={() => setActive(i)} />
              )}
            </m.div>
          );
        })}
      </div>

      <div className={s.carouselFooter}>
        <p className={s.carouselCount} aria-live="polite">
          <b>{pad(active + 1)}</b> / {pad(count)}
          <span className={s.carouselCurrent}>{titles[active]}</span>
        </p>
        <div className={s.carouselDots} role="group" aria-label={t.trackLabel}>
          {titles.map((title, i) => (
            <button
              key={title}
              type="button"
              className={clsx(s.dot, i === active && s.dotActive)}
              aria-label={title}
              aria-current={i === active || undefined}
              onClick={() => setActive(i)}
            >
              {i === active && running && (
                <m.span
                  key={`p${active}`}
                  className={s.dotProgress}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <span className={s.carouselFooterText}>{t.footer}</span>
      </div>
    </>
  );
}
