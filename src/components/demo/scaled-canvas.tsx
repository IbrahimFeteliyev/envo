"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders children on a fixed-width canvas (e.g. a 1280px desktop page) and
 * scales it down to the frame width — the "live preview" on demo cards.
 * The scale is a CSS variable: classes on the frame give a close initial value
 * before hydration, the ResizeObserver then makes it exact.
 */
export function ScaledCanvas({ width, children, className }: { width: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      el.style.setProperty("--canvas-scale", String(entry.contentRect.width / width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, transform: "scale(var(--canvas-scale))" }}>
        {children}
      </div>
    </div>
  );
}
