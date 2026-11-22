"use client";

import { m, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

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
