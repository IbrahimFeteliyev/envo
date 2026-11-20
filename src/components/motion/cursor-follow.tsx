"use client";

import { AnimatePresence, m, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** A "View" bubble that follows the mouse inside a card (desktop pointers only). */
export function CursorFollow({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 });

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "relative", cursor: active ? "none" : undefined }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={() => setActive(false)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
    >
      {children}
      <AnimatePresence>
        {active && (
          <m.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 -ml-12 -mt-12 flex size-24 items-center justify-center gap-1 rounded-full bg-ink/90 text-sm font-medium text-white backdrop-blur"
            style={{ x: sx, y: sy }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
          >
            {label}
            <ArrowUpRight className="size-4" />
          </m.span>
        )}
      </AnimatePresence>
    </div>
  );
}
