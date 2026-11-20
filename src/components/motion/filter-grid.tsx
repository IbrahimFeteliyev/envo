"use client";

import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "./reveal";

interface FilterItem {
  id: string;
  group: string;
  node: ReactNode;
  className?: string;
}

/**
 * Animated client-side filtering of server-rendered cards.
 * Cards stay in the HTML for crawlers; filtering is a progressive enhancement.
 */
export function FilterGrid({
  items,
  filters,
  allLabel,
  label,
  className,
}: {
  items: FilterItem[];
  filters: { value: string; label: string; count?: number }[];
  allLabel: string;
  label: string;
  className?: string;
}) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? items : items.filter((i) => i.group === active);
  const options = [{ value: "all", label: allLabel, count: items.length }, ...filters];

  return (
    <LayoutGroup>
      <div role="toolbar" aria-label={label} className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {options.map((o) => {
          const selected = o.value === active;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(o.value)}
              className={cn(
                "relative flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                selected ? "text-white" : "bg-mist text-body ring-1 ring-line hover:text-ink",
              )}
            >
              {selected && (
                <m.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{o.label}</span>
              {o.count !== undefined && (
                <span className={cn("relative font-mono text-xs", selected ? "text-white/60" : "text-subtle")}>{o.count}</span>
              )}
            </button>
          );
        })}
      </div>

      <m.ul layout className={className}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <m.li
              key={item.id}
              layout
              className={item.className}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              {item.node}
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </LayoutGroup>
  );
}
