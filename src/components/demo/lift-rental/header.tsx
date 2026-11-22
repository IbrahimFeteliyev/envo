"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { Copy } from "./content";
import { s } from "./styles";
import { Wordmark } from "./ui";

type Props = {
  brand: string;
  badge: string;
  copy: Copy["header"];
};

export function Header({ brand, badge, copy }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, close on Escape and when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 64rem)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`${s.header} sticky z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? "border-(--lr-ink)/[0.06] bg-(--lr-paper)/85 backdrop-blur-xl" : "border-transparent bg-(--lr-paper)/0"
      }`}
    >
      <div className={`${s.container} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" aria-label={`${brand} — ${copy.home}`} className="rounded-full">
          <Wordmark brand={brand} badge={badge} />
        </a>

        <nav aria-label={copy.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {copy.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-(--lr-ink)/65 transition-colors hover:bg-(--lr-ink)/[0.04] hover:text-(--lr-ink)"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#order"
            className="hidden items-center gap-2 rounded-full bg-(--lr-gold) px-4.5 py-2.5 text-sm font-semibold text-(--lr-ink) transition hover:bg-(--lr-gold-2) sm:inline-flex"
          >
            {copy.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? copy.close : copy.menu}
            className="relative grid size-11 place-items-center rounded-full border border-(--lr-ink)/15 lg:hidden"
          >
            <span
              className={`absolute h-px w-4.5 bg-(--lr-ink) transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
            />
            <span
              className={`absolute h-px w-4.5 bg-(--lr-ink) transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
            />
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        id={menuId}
        hidden={!open}
        data-lenis-prevent=""
        className={`${s.menuPanel} absolute inset-x-0 top-full overflow-y-auto border-t border-(--lr-ink)/[0.06] bg-(--lr-paper) lg:hidden`}
      >
        <nav className={`${s.container} flex flex-col py-6`} aria-label={copy.navLabel}>
          {copy.nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ "--lr-d": `${80 + i * 50}ms` } as CSSProperties}
              className={`${s.rise} ${s.display} border-b border-(--lr-ink)/[0.06] py-4 text-3xl font-medium tracking-tight text-(--lr-ink)`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#order"
            onClick={() => setOpen(false)}
            style={{ "--lr-d": "380ms" } as CSSProperties}
            className={`${s.rise} mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-(--lr-gold) px-6 py-4 font-semibold text-(--lr-ink)`}
          >
            {copy.cta}
            <ArrowRight className="size-4.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
