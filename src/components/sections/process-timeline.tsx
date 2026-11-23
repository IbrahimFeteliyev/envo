"use client";

import { AnimatePresence, m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { cn, pad } from "@/lib/utils";

const DWELL = 3200;

/**
 * Four-step process: the active step advances 1 → 4 (and loops) while the
 * section is on screen, the connector fills up to it, and the step text
 * cross-fades. Hover/focus/click pauses it on a step; reduced motion keeps it still.
 */
export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const last = steps.length - 1;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!inView || paused || reduced) return;
    const id = setTimeout(() => setActive((i) => (i === last ? 0 : i + 1)), DWELL);
    return () => clearTimeout(id);
  }, [active, inView, paused, reduced, last]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Desktop: horizontal track */}
      <div className="relative hidden md:block">
        <div aria-hidden="true" className="absolute inset-x-[1.25rem] top-[1.25rem] h-px bg-line-strong" />
        <m.div
          aria-hidden="true"
          className="absolute left-[1.25rem] top-[1.25rem] h-px origin-left bg-accent"
          initial={false}
          animate={{ width: `calc((100% - 2.5rem) * ${active / last})` }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        />
        <ol className="relative grid grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <li key={step.title}>
              <StepButton index={i} active={i === active} done={i < active} onSelect={() => setActive(i)} title={step.title} />
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={i === active ? "on" : "off"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: i === active ? 1 : 0.5, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="mt-1.5 max-w-[17rem] text-[0.95rem] leading-relaxed text-muted"
                >
                  {step.text}
                </m.p>
              </AnimatePresence>
              <Dwell running={i === active && inView && !paused && !reduced} />
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile: vertical track */}
      <ol className="relative md:hidden">
        <span aria-hidden="true" className="absolute bottom-5 left-[1.25rem] top-5 w-px bg-line-strong" />
        <m.span
          aria-hidden="true"
          className="absolute left-[1.25rem] top-5 w-px origin-top bg-accent"
          initial={false}
          animate={{ height: `calc((100% - 2.5rem) * ${active / last})` }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        />
        {steps.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-7 last:pb-0">
            <StepDot index={i} active={i === active} done={i < active} onSelect={() => setActive(i)} label={step.title} />
            <div className={cn("pt-1.5 transition-opacity duration-500", i === active ? "opacity-100" : "opacity-55")}>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <span className="sr-only" aria-live="polite">
        {pad(active + 1)} — {steps[active].title}
      </span>
    </div>
  );
}

function StepButton({
  index,
  active,
  done,
  title,
  onSelect,
}: {
  index: number;
  active: boolean;
  done: boolean;
  title: string;
  onSelect: () => void;
}) {
  return (
    <button type="button" onClick={onSelect} aria-current={active ? "step" : undefined} className="group block w-full text-left">
      <StepCircle index={index} active={active} done={done} />
      <h3
        className={cn(
          "mt-5 text-lg font-semibold tracking-[-0.02em] transition-colors duration-300",
          active ? "text-ink" : "text-muted group-hover:text-ink",
        )}
      >
        {title}
      </h3>
    </button>
  );
}

function StepDot({ index, active, done, label, onSelect }: { index: number; active: boolean; done: boolean; label: string; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} aria-label={label} aria-current={active ? "step" : undefined} className="relative z-10 self-start">
      <StepCircle index={index} active={active} done={done} />
    </button>
  );
}

function StepCircle({ index, active, done }: { index: number; active: boolean; done: boolean }) {
  return (
    <span className="relative z-10 grid size-10 shrink-0 place-items-center">
      {active && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-accent/35 [animation-duration:1.6s]" />}
      <span
        className={cn(
          "relative grid size-10 place-items-center rounded-full font-mono text-[13px] transition-[background-color,color,box-shadow,transform] duration-500",
          active
            ? "scale-110 bg-accent-strong text-white shadow-glow"
            : done
              ? "bg-ink text-white"
              : "bg-white text-muted ring-1 ring-line-strong",
        )}
      >
        {pad(index + 1)}
      </span>
    </span>
  );
}

/** Thin bar under the active step that runs for the dwell time. */
function Dwell({ running }: { running: boolean }) {
  return (
    <span aria-hidden="true" className="mt-5 block h-0.5 w-24 overflow-hidden rounded-full bg-line">
      {running && (
        <m.span
          className="block h-full rounded-full bg-accent"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: DWELL / 1000, ease: "linear" }}
        />
      )}
    </span>
  );
}
