"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
  icon?: ReactNode;
}

type Field = "service" | "budget" | "timeline";

interface StarterBarProps {
  contactHref: string;
  services: Option[];
  budgets: Option[];
  timelines: Option[];
  labels: {
    aria: string;
    service: string;
    servicePlaceholder: string;
    budget: string;
    budgetPlaceholder: string;
    timeline: string;
    timelinePlaceholder: string;
    submit: string;
  };
}

/**
 * Airbnb-style "search" bar, re-imagined as a project planner. Picks are
 * forwarded to the contact form as query params so the lead arrives pre-qualified.
 */
export function StarterBar({ contactHref, services, budgets, timelines, labels }: StarterBarProps) {
  const [values, setValues] = useState<Record<Field, string>>({ service: "", budget: "", timeline: "" });
  const [open, setOpen] = useState<Field | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const fields: { key: Field; label: string; placeholder: string; options: Option[] }[] = [
    { key: "service", label: labels.service, placeholder: labels.servicePlaceholder, options: services },
    { key: "budget", label: labels.budget, placeholder: labels.budgetPlaceholder, options: budgets },
    { key: "timeline", label: labels.timeline, placeholder: labels.timelinePlaceholder, options: timelines },
  ];

  const target = useMemo(() => {
    const params = new URLSearchParams();
    (Object.keys(values) as Field[]).forEach((k) => values[k] && params.set(k, values[k]));
    const qs = params.toString();
    return `${contactHref}${qs ? `?${qs}` : ""}#brief`;
  }, [values, contactHref]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    const next = fields.findIndex((f) => f.key === field) + 1;
    setOpen(fields[next] && !values[fields[next].key] ? fields[next].key : null);
  };

  const labelOf = (field: Field) => fields.find((f) => f.key === field)!.options.find((o) => o.value === values[field])?.label;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[52rem]" role="group" aria-label={labels.aria}>
      {/* Desktop bar */}
      <div
        className={cn(
          "hidden items-center rounded-full p-2 shadow-pill ring-1 ring-black/[0.07] transition-[background-color,box-shadow] duration-300 md:flex",
          open ? "bg-cloud" : "bg-white hover:shadow-card",
        )}
      >
        {fields.map((field, i) => {
          const active = open === field.key;
          const selected = labelOf(field.key);
          return (
            <div key={field.key} className="flex min-w-0 flex-1 items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn("h-8 w-px bg-line-strong transition-opacity", (open === field.key || open === fields[i - 1].key) && "opacity-0")}
                />
              )}
              <button
                type="button"
                aria-expanded={active}
                aria-haspopup="listbox"
                onClick={() => setOpen(active ? null : field.key)}
                className={cn(
                  "min-w-0 flex-1 rounded-full px-6 py-2.5 text-left transition-[background-color,box-shadow] duration-300",
                  active ? "bg-white shadow-card" : "hover:bg-black/[0.04]",
                )}
              >
                <span className="block text-xs font-semibold text-ink">{field.label}</span>
                <span className={cn("block truncate text-sm", selected ? "font-medium text-ink" : "text-muted")}>
                  {selected ?? field.placeholder}
                </span>
              </button>
            </div>
          );
        })}
        <Link
          href={target}
          className="group ml-2 flex h-14 shrink-0 items-center gap-2 rounded-full bg-accent-strong pl-6 pr-5 font-medium text-white shadow-glow transition-colors hover:bg-accent-hover"
        >
          {labels.submit}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            key={open}
            role="listbox"
            aria-label={fields.find((f) => f.key === open)!.label}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className={cn(
              "absolute top-[calc(100%+12px)] z-30 hidden w-[22rem] rounded-[1.75rem] bg-white p-2.5 text-left shadow-lift ring-1 ring-black/[0.06] md:block",
              open === "service" && "left-0",
              open === "budget" && "left-1/2 -translate-x-1/2",
              open === "timeline" && "right-24",
            )}
          >
            {fields
              .find((f) => f.key === open)!
              .options.map((option) => {
                const selected = values[open] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => choose(open, option.value)}
                    className={cn(
                      "flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left text-[0.95rem] transition-colors",
                      selected ? "bg-mist font-medium text-ink" : "text-body hover:bg-mist hover:text-ink",
                    )}
                  >
                    {option.icon && (
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cloud text-ink">{option.icon}</span>
                    )}
                    <span className="flex-1">{option.label}</span>
                    {selected && <Check className="size-4 text-accent" aria-hidden="true" />}
                  </button>
                );
              })}
          </m.div>
        )}
      </AnimatePresence>

      {/* Mobile: native selects for best usability */}
      <div className="rounded-[1.75rem] bg-white p-2 text-left shadow-pill ring-1 ring-black/[0.07] md:hidden">
        {fields.map((field, i) => (
          <label key={field.key} className={cn("relative block px-4 py-3", i > 0 && "border-t border-line")}>
            <span className="block text-xs font-semibold text-ink">{field.label}</span>
            <select
              value={values[field.key]}
              onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
              className="mt-0.5 w-full appearance-none bg-transparent pr-6 text-[0.95rem] text-ink outline-none invalid:text-muted"
              required
            >
              <option value="" disabled>
                {field.placeholder}
              </option>
              {field.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute bottom-4 right-4 size-4 text-muted" aria-hidden="true" />
          </label>
        ))}
        <Link
          href={target}
          className="mt-1 flex h-14 items-center justify-center gap-2 rounded-full bg-accent-strong font-medium text-white shadow-glow"
        >
          {labels.submit}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
