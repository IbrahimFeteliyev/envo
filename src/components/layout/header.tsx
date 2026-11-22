"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePublicPathname } from "@/i18n/use-public-pathname";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { buttonClasses, ArrowSwap } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { SlugMap } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";

export interface NavService {
  id: string;
  title: string;
  text: string;
  href: string;
  icon: ReactNode;
  tone: string;
}

export interface HeaderProps {
  locale: Locale;
  homeHref: string;
  servicesHref: string;
  contactHref: string;
  links: { href: string; label: string }[];
  services: NavService[];
  slugMap: SlugMap;
  /** Confirmed contact channels only (null until Envo confirms them). */
  contact: { email: string | null; phone: string | null; phoneHref: string | null };
  labels: {
    services: string;
    allServices: string;
    startProject: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    megaTitle: string;
    megaText: string;
    megaCta: string;
    menu: string;
    home: string;
    getInTouch: string;
  };
}

export const toneBg: Record<string, string> = {
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  lilac: "bg-lilac text-lilac-ink",
  mint: "bg-mint text-mint-ink",
};

export function Header(props: HeaderProps) {
  const { locale, homeHref, servicesHref, contactHref, links, services, slugMap, labels } = props;
  const pathname = usePublicPathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const megaId = useId();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    if (megaOpen || menuOpen) return;
    setHidden(y > 240 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  // Close overlays on navigation.
  useEffect(() => {
    setMegaOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  }, []);

  const isActive = (href: string) =>
    href === homeHref ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const solid = scrolled || megaOpen;

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      >
        <div className="container-x pt-3">
          <div
            className={cn(
              "relative flex h-16 items-center justify-between gap-3 rounded-full pl-5 pr-2 transition-[background-color,box-shadow,backdrop-filter] duration-500",
              solid
                ? "bg-white/80 shadow-pill ring-1 ring-black/[0.06] backdrop-blur-xl backdrop-saturate-150"
                : "bg-white/0",
            )}
          >
            <Link href={homeHref} aria-label={`${siteConfig.name} — ${labels.home}`} className="rounded-full">
              <Logo />
            </Link>

            <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
              <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
                <li onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={() => setMegaOpen((v) => !v)}
                    onMouseEnter={() => setHovered("services")}
                    className={cn(
                      "relative flex h-10 items-center gap-1.5 rounded-full px-4 text-[0.92rem] font-medium transition-colors",
                      isActive(servicesHref) ? "text-ink" : "text-body hover:text-ink",
                    )}
                  >
                    {hovered === "services" && <HoverPill />}
                    {isActive(servicesHref) && <ActiveDot />}
                    <span className="relative">{labels.services}</span>
                    <ChevronDown
                      className={cn("relative size-3.5 transition-transform duration-300", megaOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                </li>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onMouseEnter={() => setHovered(link.href)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "relative flex h-10 items-center rounded-full px-4 text-[0.92rem] font-medium transition-colors",
                        isActive(link.href) ? "text-ink" : "text-body hover:text-ink",
                      )}
                    >
                      {hovered === link.href && <HoverPill />}
                      {isActive(link.href) && <ActiveDot />}
                      <span className="relative">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <LocaleSwitcher locale={locale} slugMap={slugMap} label={labels.language} />
              <span className="hidden sm:block">
                <Link href={contactHref} className={buttonClasses({ size: "sm", arrow: true })}>
                  <span>{labels.startProject}</span>
                  <span className="grid size-7 place-items-center rounded-full bg-white/12">
                    <ArrowSwap />
                  </span>
                </Link>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={labels.openMenu}
                aria-expanded={menuOpen}
                className="flex h-11 items-center gap-2 rounded-full bg-white pl-3.5 pr-1.5 shadow-pill ring-1 ring-black/[0.06] transition hover:shadow-card lg:hidden"
              >
                <Menu className="size-4" aria-hidden="true" />
                <span className="grid size-8 place-items-center rounded-full bg-ink text-white">
                  <span className="size-2 rotate-45 rounded-[2px] bg-accent" />
                </span>
              </button>
            </div>

            <AnimatePresence>
              {megaOpen && (
                <m.div
                  id={megaId}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="absolute inset-x-0 top-[calc(100%+10px)] hidden origin-top grid-cols-[1fr_1fr_1fr_17rem] gap-2 rounded-[1.75rem] bg-white p-2.5 shadow-lift ring-1 ring-black/[0.06] lg:grid"
                >
                  {services.map((service, i) => (
                    <m.div
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.5, ease: EASE_OUT_EXPO }}
                    >
                      <Link
                        href={service.href}
                        className="group flex h-full flex-col items-start gap-4 rounded-2xl p-5 transition-colors hover:bg-mist"
                      >
                        <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", toneBg[service.tone])}>
                          {service.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5 font-medium text-ink">
                            {service.title}
                            <ArrowUpRight
                              className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1 block text-sm leading-snug text-muted">{service.text}</span>
                        </span>
                      </Link>
                    </m.div>
                  ))}
                  <Link
                    href={contactHref}
                    className="group relative col-start-4 row-span-2 row-start-1 flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.6),transparent)] transition-transform duration-700 group-hover:scale-125"
                    />
                    <span className="relative">
                      <span className="block text-lg font-semibold tracking-tight">{labels.megaTitle}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-white/65">{labels.megaText}</span>
                    </span>
                    <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium">
                      {labels.megaCta}
                      <span className="grid size-8 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                  <Link
                    href={servicesHref}
                    className="col-span-3 flex items-center justify-between rounded-2xl bg-mist px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-cloud"
                  >
                    {labels.allServices}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu {...props} onClose={() => setMenuOpen(false)} isActive={isActive} />}
      </AnimatePresence>
    </>
  );
}

function HoverPill() {
  return (
    <m.span
      layoutId="nav-hover"
      className="absolute inset-0 rounded-full bg-cloud/80"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

function ActiveDot() {
  return <span aria-hidden="true" className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent" />;
}
