import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getSlugMap } from "@/content";
import type { Demo } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { brandIcons } from "./demo-site";

/**
 * Envo bar on top of every sample website: it states that the page is a demo,
 * leads back to Envo and opens the demo request. Sticky, so the label stays visible.
 */
export function DemoBar({ demo, locale, t }: { demo: Demo; locale: Locale; t: Dictionary }) {
  return (
    <div className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-[88rem] items-center gap-3 px-4 md:px-6">
        <Link href={href(locale, "home")} aria-label={`${siteConfig.name} — ${t.demo.envoHome}`} className="shrink-0 rounded-full">
          <Logo className="[&>span:last-child]:text-[1.15rem] [&>svg]:size-[22px]" />
        </Link>
        <span aria-hidden="true" className="hidden h-5 w-px bg-line-strong sm:block" />
        <p className="flex min-w-0 items-center gap-2 text-sm">
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-hover ring-1 ring-accent-muted">
            {t.demo.badge}
          </span>
          <span className="hidden truncate text-muted sm:inline">
            {t.demo.label} · <span className="font-medium text-ink">{demo.industry}</span>
          </span>
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Link
            href={href(locale, "demos")}
            className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-body transition-colors hover:bg-cloud/80 hover:text-ink md:inline-flex"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.demo.allDemos}
          </Link>
          <LocaleSwitcher locale={locale} slugMap={getSlugMap()} label={t.nav.language} />
          <Link href={briefHref(locale, { service: "web", request: "demo", industry: demo.id })} className={buttonClasses({ variant: "accent", size: "sm" })}>
            <span className="hidden sm:inline">{t.demo.cta}</span>
            <span className="sm:hidden">{t.demo.ctaShort}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Envo section after a sample website: request a demo or browse the other demos. */
export function DemoOutro({ demo, others, locale, t }: { demo: Demo; others: Demo[]; locale: Locale; t: Dictionary }) {
  return (
    <section className="bg-paper px-3 py-16 md:px-5 md:py-24" aria-labelledby="demo-outro-title">
      <div className="relative isolate mx-auto max-w-[86rem] overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-white md:px-14 md:py-20">
        <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.45),transparent)]" />
        <Eyebrow tone="light">{t.demo.outroEyebrow}</Eyebrow>
        <h2 id="demo-outro-title" className="text-h2 mt-5 max-w-3xl">
          <AccentText text={t.demo.outroTitle} accentClassName="text-accent" />
        </h2>
        <p className="text-lead mt-5 max-w-2xl text-white/65">{t.demo.outroText}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={briefHref(locale, { service: "web", request: "demo", industry: demo.id })} variant="accent" size="lg" arrow>
            {t.demo.cta}
          </ButtonLink>
          <ButtonLink href={href(locale, "demos")} variant="outline-light" size="lg">
            {t.demo.allDemos}
          </ButtonLink>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[86rem] px-2 md:px-0">
        <p className="eyebrow text-subtle">{t.demo.otherDemos}</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {others.map((o) => {
            const Icon = brandIcons[o.icon];
            return (
              <li key={o.id}>
                <Link
                  href={href(locale, "demos", o.slug)}
                  className="group flex items-center gap-4 rounded-[1.5rem] bg-mist p-5 ring-1 ring-line transition hover:bg-white hover:shadow-card"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl text-white" style={{ background: o.palette.brand }}>
                    <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-ink">{o.industry}</span>
                    <span className="text-sm text-muted">{t.cta.viewDemo}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
