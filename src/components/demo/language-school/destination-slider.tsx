"use client";

import { clsx } from "clsx";
import { AnimatePresence, m, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { destinationImages } from "./data";
import { useDemo } from "./demo-context";
import { s } from "./styles";

const AUTOPLAY = 6500;
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Study-abroad destinations: cross-fading photo with a slow Ken Burns zoom,
 * auto-advancing while visible (paused on hover/focus), prev/next and country tabs
 * with a progress line on the active one.
 */
export function DestinationSlider() {
  const { copy } = useDemo();
  const t = copy.abroad;
  const count = t.destinations.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const running = inView && !paused && !reduced;
  const d = t.destinations[active];

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % count), AUTOPLAY);
    return () => clearTimeout(id);
  }, [active, running, count]);

  return (
    <div
      ref={ref}
      className={s.slider}
      role="region"
      aria-roledescription={copy.courses.roleDescription}
      aria-label={t.sliderLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={s.destImage}>
        <AnimatePresence initial={false}>
          <m.div
            key={active}
            className={s.destLayer}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9, ease }, scale: { duration: reduced ? 0 : AUTOPLAY / 1000 + 1, ease: "linear" } }}
          >
            <Image src={destinationImages[active]} alt={d.alt} fill sizes="(max-width: 900px) 92vw, 640px" className={s.destImg} />
          </m.div>
        </AnimatePresence>
        <div className={s.destShade} />
        <span className={s.destCity}>
          <MapPin size={14} aria-hidden="true" />
          {d.city}
        </span>
        <div className={s.destCaption} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease }}>
              <h3 className={s.destName}>{d.name}</h3>
              <p className={s.destText}>{d.text}</p>
            </m.div>
          </AnimatePresence>
        </div>
        <div className={s.destControls}>
          <button type="button" className={`${s.iconButton} ${s.destControlBtn}`} onClick={() => setActive((active + count - 1) % count)} aria-label={t.prev}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className={`${s.iconButton} ${s.destControlBtn}`} onClick={() => setActive((active + 1) % count)} aria-label={t.next}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={s.destTabs} role="group" aria-label={t.tabsLabel}>
        {t.destinations.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className={clsx(s.destTab, i === active && s.destTabActive)}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className={s.destNumber}>0{i + 1}</span>
            {item.name}
            <span className={s.destTabLine} aria-hidden="true">
              {i === active && running && (
                <m.span
                  key={`p${active}`}
                  className={s.destTabProgress}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY / 1000, ease: "linear" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
