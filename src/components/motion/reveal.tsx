"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type Tag = "div" | "li" | "span" | "section" | "article" | "p" | "ul" | "figure";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  as?: Tag;
  amount?: number;
}

/** Fade + lift into view once. `data-reveal` keeps content visible without JS (see layout noscript). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
  duration = 0.9,
  as = "div",
  amount = 0.15,
}: RevealProps) {
  const Component = m[as] as typeof m.div;
  return (
    <Component
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{ duration, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </Component>
  );
}

const container: Variants = {
  hidden: {},
  show: (stagger: number = 0.08) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT_EXPO } },
};

export function Stagger({
  children,
  className,
  stagger = 0.08,
  as = "div",
  amount = 0.12,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: Tag;
  amount?: number;
}) {
  const Component = m[as] as typeof m.div;
  return (
    <Component
      className={className}
      variants={container}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const Component = m[as] as typeof m.div;
  return (
    <Component data-reveal="" className={className} variants={item}>
      {children}
    </Component>
  );
}
