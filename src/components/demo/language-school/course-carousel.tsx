"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useDemo } from "./demo-context";
import { s } from "./styles";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Horizontal course track: native touch scrolling with snap, arrow buttons,
 * keyboard arrows (when the track is focused) and a progress line.
 * The heading and cards are rendered on the server and passed in.
 */
export function CourseCarousel({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const { copy } = useDemo();
  const t = copy.courses;
  const track = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ start: true, end: false, progress: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setPos({ start: el.scrollLeft < 8, end: el.scrollLeft >= max - 8, progress: max > 0 ? el.scrollLeft / max : 0 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  function move(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    el.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? 320) + gap), behavior: reduceMotion() ? "instant" : "smooth" });
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <>
      <div className={s.sectionTop}>
        {heading}
        <div className={s.controlsGroup}>
          <a href="#contact" className={s.helpLink}>
            {t.help} <ArrowRight size={15} aria-hidden="true" />
          </a>
          <div className={s.carouselControls}>
            <button type="button" className={s.iconButton} disabled={pos.start} onClick={() => move(-1)} aria-label={t.prev} aria-controls="ls-course-track">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={s.iconButton} disabled={pos.end} onClick={() => move(1)} aria-label={t.next} aria-controls="ls-course-track">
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
      >
        {children}
      </div>

      <div className={s.carouselFooter}>
        <div className={s.progress} aria-hidden="true">
          <span className={s.progressBar} style={{ transform: `translateX(${pos.progress * 100}%)` }} />
        </div>
        <span className={s.carouselFooterText}>{t.footer}</span>
      </div>
    </>
  );
}
