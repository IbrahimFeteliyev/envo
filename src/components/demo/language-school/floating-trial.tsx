"use client";

import { clsx } from "clsx";
import { CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemo } from "./demo-context";
import { s } from "./styles";

/**
 * Floating "Trial lesson" button (replaces the source's messenger button). It sits in a
 * sticky dock at the end of the demo, so it never floats over the Envo outro.
 */
export function FloatingTrial() {
  const { copy, open, modal } = useDemo();
  const [hidden, setHidden] = useState(true);

  // Hidden while the hero (it has its own CTAs) or the sign-up section is on screen.
  useEffect(() => {
    const targets = ["ls-hero", "contact"].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setHidden(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isHidden = hidden || modal !== null;

  return (
    <div className={s.floatingDock}>
      <button
        type="button"
        className={clsx(s.floatingBtn, isHidden && s.floatingHidden)}
        aria-label={copy.floating.aria}
        tabIndex={isHidden ? -1 : undefined}
        aria-hidden={isHidden || undefined}
        onClick={() => open({ type: "signup" })}
      >
        <span className={s.floatingPulse} aria-hidden="true" />
        <CalendarCheck size={19} aria-hidden="true" />
        {copy.floating.label}
      </button>
    </div>
  );
}
