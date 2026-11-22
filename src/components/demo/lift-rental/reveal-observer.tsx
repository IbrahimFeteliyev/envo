"use client";

import { useEffect } from "react";
import { s } from "./styles";

/**
 * Scroll reveal for `[data-lr-reveal]` inside the demo root. Content is only
 * hidden once this runs (and never with reduced motion), so it's visible without JS.
 */
export function RevealObserver({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-lr-reveal]"));
    // Whatever is already on screen stays put; only content further down animates in.
    const vh = window.innerHeight;
    for (const el of items) {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add(s.visible);
    }
    root.classList.add(s.revealReady);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(s.visible);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.filter((el) => !el.classList.contains(s.visible)).forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove(s.revealReady);
    };
  }, [rootId]);

  return null;
}
