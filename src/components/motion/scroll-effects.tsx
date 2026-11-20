"use client";

import { AnimatePresence, m, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "./reveal";

/* ───────── Sticky stacking cards (desktop) ───────── */

export function StackCards({ items }: { items: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative space-y-6 lg:space-y-0">
      {items.map((node, i) => (
        <StackCard key={i} index={i} total={items.length} progress={scrollYProgress}>
          {node}
        </StackCard>
      ))}
    </div>
  );
}

function StackCard({
  index,
  total,
  progress,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const target = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, target]);
  const dim = useTransform(progress, [index / total, Math.min(1, (index + 1) / total)], [0, index === total - 1 ? 0 : 0.06]);
  return (
    <div
      className="lg:sticky lg:top-0 lg:pt-[calc((100svh_-_min(40rem,78svh))/2_+_var(--stack-offset))]"
      style={{ ["--stack-offset" as string]: `${index * 1.4}rem` }}
    >
      <m.div style={{ scale }} className="relative w-full origin-top">
        {children}
        <m.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[2.25rem] bg-ink" />
      </m.div>
    </div>
  );
}

/* ───────── Process rail with scroll progress ───────── */

export function ProcessRail({ steps }: { steps: { title: string; text: string; duration?: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-white/12" />
      <m.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0"
      />
      {steps.map((step, i) => (
        <ProcessStep key={step.title} index={i} step={step} progress={scrollYProgress} total={steps.length} />
      ))}
    </ol>
  );
}

function ProcessStep({
  step,
  index,
  total,
  progress,
}: {
  step: { title: string; text: string; duration?: string };
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const at = index / Math.max(1, total - 1);
  const active = useTransform(progress, [at - 0.12, at], [0, 1], { clamp: true });
  const bg = useTransform(active, [0, 1], ["rgb(255 255 255 / 0.06)", "rgb(221 53 24 / 1)"]);
  const color = useTransform(active, [0, 1], ["rgb(255 255 255 / 0.55)", "rgb(255 255 255 / 1)"]);
  const textOpacity = useTransform(active, [0, 1], [0.85, 1]);

  return (
    <li className="relative grid grid-cols-[2.8rem_1fr] gap-6 pb-12 last:pb-0 md:gap-8">
      <m.span
        style={{ backgroundColor: bg, color }}
        className="relative z-10 grid size-[2.8rem] place-items-center rounded-full font-mono text-sm ring-1 ring-white/10"
      >
        0{index + 1}
      </m.span>
      <m.div style={{ opacity: textOpacity }} className="pt-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-[1.75rem]">{step.title}</h3>
          {step.duration && (
            <span className="rounded-full bg-white/8 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/75 ring-1 ring-white/10">
              {step.duration}
            </span>
          )}
        </div>
        <p className="mt-3 max-w-xl text-[1.05rem] leading-relaxed text-white/70">{step.text}</p>
      </m.div>
    </li>
  );
}

/* ───────── Testimonials slider ───────── */

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  client: string;
  result: { value: string; label: string };
  color: string;
}

export function TestimonialsSlider({ items, interval = 7000 }: { items: TestimonialItem[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = items[index];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => clearTimeout(id);
  }, [index, paused, interval, items.length]);

  return (
    <div
      className="grid gap-10 lg:grid-cols-12 lg:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative lg:col-span-8">
        <Quote className="size-10 text-accent" strokeWidth={1.5} aria-hidden="true" />
        <div className="relative mt-6 min-h-[15rem] md:min-h-[13rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <m.figure
              key={index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              <blockquote className="text-[1.6rem] font-medium leading-[1.3] tracking-[-0.03em] text-ink md:text-[2.15rem]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  className="grid size-12 place-items-center rounded-full text-sm font-semibold text-white"
                  style={{ background: item.color }}
                  aria-hidden="true"
                >
                  {item.author
                    .replace(/^Dr\.?\s|^д-р\s/i, "")
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{item.author}</span>
                  <span className="block text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </m.figure>
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="grid gap-2" role="tablist" aria-label="Testimonials">
          {items.map((t, i) => (
            <button
              key={t.client}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "group relative overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors",
                i === index ? "bg-mist" : "hover:bg-mist/60",
              )}
            >
              <span className="flex items-center justify-between gap-4">
                <span className={cn("font-medium", i === index ? "text-ink" : "text-muted")}>{t.client}</span>
                <span className={cn("font-mono text-sm", i === index ? "text-accent" : "text-subtle")}>{t.result.value}</span>
              </span>
              {i === index && (
                <m.span
                  key={`${index}-${paused}`}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-0.5 bg-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: paused ? "0%" : "100%" }}
                  transition={{ duration: paused ? 0 : interval / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Reading progress (blog) ───────── */

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <m.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />;
}

/* ───────── Parallax ───────── */

export function Parallax({ children, offset = 60, className }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <m.div ref={ref} style={{ y }} className={className}>
      {children}
    </m.div>
  );
}
