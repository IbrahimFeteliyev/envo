"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { usePublicPathname } from "@/i18n/use-public-pathname";
import { useEffect, useId, useRef, useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { translatePathname, type SlugMap } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Switches language while staying on the equivalent page (localized slugs
 * included). Uses a full navigation so <html lang> and all copy reset cleanly.
 */
export function LocaleSwitcher({ locale, slugMap, label }: { locale: Locale; slugMap: SlugMap; label: string }) {
  const pathname = usePublicPathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-body transition-colors hover:bg-cloud/80 hover:text-ink"
      >
        <Globe className="size-4" aria-hidden="true" />
        <span className="sr-only">{label}: </span>
        <span className="font-mono text-xs tracking-wider">{localeMeta[locale].short}</span>
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            id={id}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="absolute right-0 top-[calc(100%+10px)] w-52 origin-top-right rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-black/[0.06]"
          >
            {locales.map((l) => (
              <li key={l}>
                <a
                  href={translatePathname(pathname, l, slugMap)}
                  hrefLang={localeMeta[l].htmlLang}
                  lang={localeMeta[l].htmlLang}
                  aria-current={l === locale ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:bg-mist",
                    l === locale ? "font-medium text-ink" : "text-body",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 font-mono text-[11px] tracking-wider text-subtle">{localeMeta[l].short}</span>
                    {localeMeta[l].label}
                  </span>
                  {l === locale && <Check className="size-4 text-accent" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
