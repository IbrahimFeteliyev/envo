"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePublicPathname } from "@/i18n/use-public-pathname";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/brand/logo";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { useLenis } from "@/components/motion/smooth-scroll";
import { localeMeta, locales } from "@/i18n/config";
import { translatePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { HeaderProps } from "./header";
import { toneBg } from "./header";

export function MobileMenu({
  locale,
  homeHref,
  servicesHref,
  contactHref,
  links,
  services,
  slugMap,
  contact,
  labels,
  onClose,
  isActive,
}: HeaderProps & { onClose: () => void; isActive: (href: string) => boolean }) {
  const lenis = useLenis();
  const pathname = usePublicPathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [lenis, onClose]);

  const primary = [{ href: homeHref, label: labels.home }, { href: servicesHref, label: labels.services }, ...links];

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={labels.menu}
      data-lenis-prevent
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0 round 0 0 2rem 2rem)" }}
      animate={{ clipPath: "inset(0 0 0% 0 round 0 0 0rem 0rem)" }}
      exit={{ clipPath: "inset(0 0 100% 0 round 0 0 2rem 2rem)", transition: { duration: 0.5, ease: EASE_OUT_EXPO } }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
    >
      <div className="container-x flex h-[4.75rem] shrink-0 items-center justify-between pt-3">
        <Link href={homeHref} onClick={onClose} className="pl-5">
          <Logo />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={labels.closeMenu}
          className="grid size-11 place-items-center rounded-full bg-ink text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-x mt-6 flex-1">
        <ul className="space-y-1">
          {primary.map((item, i) => (
            <m.li
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: EASE_OUT_EXPO }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-line py-4 text-[2rem] font-semibold tracking-[-0.04em]",
                  isActive(item.href) ? "text-ink" : "text-ink/80",
                )}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-normal tracking-normal text-subtle">0{i + 1}</span>
                  {item.label}
                </span>
                {isActive(item.href) && <span className="size-2 rotate-45 rounded-[2px] bg-accent" />}
              </Link>
            </m.li>
          ))}
        </ul>

        <m.div
          className="mt-8 grid grid-cols-2 gap-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              onClick={onClose}
              className="flex flex-col gap-3 rounded-2xl bg-mist p-4 text-sm font-medium text-ink"
            >
              <span className={cn("grid size-9 place-items-center rounded-lg", toneBg[service.tone])}>{service.icon}</span>
              {service.title}
            </Link>
          ))}
        </m.div>
      </nav>

      <m.div
        className="container-x mt-10 shrink-0 space-y-5 pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.6 }}
      >
        <div className="flex gap-2">
          {locales.map((l) => (
            <a
              key={l}
              href={translatePathname(pathname, l, slugMap)}
              hrefLang={localeMeta[l].htmlLang}
              className={cn(
                "flex-1 rounded-full py-2.5 text-center font-mono text-xs tracking-wider ring-1 transition",
                l === locale ? "bg-ink text-white ring-ink" : "text-body ring-line-strong",
              )}
            >
              {localeMeta[l].short}
            </a>
          ))}
        </div>
        <Link
          href={contactHref}
          onClick={onClose}
          className="flex h-14 items-center justify-between rounded-full bg-accent-strong pl-6 pr-2 font-medium text-white shadow-glow"
        >
          {labels.startProject}
          <span className="grid size-10 place-items-center rounded-full bg-white/20">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
        {(contact.email || (contact.phone && contact.phoneHref)) && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2">
                <Mail className="size-4" aria-hidden="true" />
                {contact.email}
              </a>
            )}
            {contact.phone && contact.phoneHref && (
              <a href={contact.phoneHref} className="inline-flex items-center gap-2">
                <Phone className="size-4" aria-hidden="true" />
                {contact.phone}
              </a>
            )}
          </div>
        )}
      </m.div>
    </m.div>
  );
}
