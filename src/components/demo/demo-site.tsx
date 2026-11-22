import {
  CalendarCheck,
  CarFront,
  ClipboardCheck,
  Clock,
  Coffee,
  CookingPot,
  Flower2,
  Gauge,
  Leaf,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Stethoscope,
  ToothbrushSparkles,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { AccentText } from "@/components/ui/accent-text";
import { MapArt } from "@/components/visuals/map-art";
import type { Demo, DemoIcon, DemoId } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Building blocks of the Envo sample websites. One set of components renders
 * both the full demo page and the scaled "live preview" on demo cards.
 *
 * - Colours come from CSS variables (`demoVars`), so each sample business keeps
 *   its own palette without touching the Envo design tokens.
 * - Layout responds to the nearest `@container` (not the viewport): the full
 *   page is as wide as the screen, the card preview is a fixed 1280px canvas,
 *   so previews always show the desktop layout.
 * - `preview` renders headings as plain text and links as spans, so cards add
 *   no extra headings or tab stops to the page.
 */

export const brandIcons: Record<DemoIcon, LucideIcon> = {
  cafe: Coffee,
  beauty: Flower2,
  auto: Wrench,
  dental: ToothbrushSparkles,
};

const artIcons: Record<DemoId, LucideIcon> = {
  cafe: CookingPot,
  beauty: Scissors,
  auto: CarFront,
  dental: ToothbrushSparkles,
};

const highlightIcons: Record<DemoId, LucideIcon[]> = {
  cafe: [Leaf, Users, CalendarCheck],
  beauty: [Sparkles, CalendarCheck, Flower2],
  auto: [Gauge, ClipboardCheck, CalendarCheck],
  dental: [Stethoscope, CalendarCheck, Users],
};

/** CSS variables for one sample business. Apply on the demo root. */
export function demoVars(demo: Demo): CSSProperties {
  const { brand, onBrand, surface, soft, ink } = demo.palette;
  return {
    "--d-brand": brand,
    "--d-on-brand": onBrand,
    "--d-surface": surface,
    "--d-soft": soft,
    "--d-ink": ink,
    "--d-muted": `color-mix(in oklab, ${ink} 66%, ${surface})`,
    "--d-line": `color-mix(in oklab, ${ink} 13%, transparent)`,
    "--d-card": demo.scheme === "dark" ? `color-mix(in oklab, ${soft} 90%, white)` : "#ffffff",
  } as CSSProperties;
}

const wrap = "mx-auto w-full max-w-[76rem] px-5 @3xl:px-8";

/** Accent words: editorial serif for the softer brands, bold sans for the technical ones. */
function headlineAccent(id: DemoId) {
  return id === "cafe" || id === "beauty"
    ? "text-(--d-brand)"
    : "font-sans! not-italic! font-semibold! tracking-[-0.04em]! text-(--d-brand)";
}

export function DemoBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-(--d-muted) ring-1 ring-(--d-line)",
        className,
      )}
    >
      {label}
    </span>
  );
}

function BrandMark({ demo, badge }: { demo: Demo; badge: string }) {
  const Icon = brandIcons[demo.icon];
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-(--d-brand) text-(--d-on-brand)">
        <Icon className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="text-[1.2rem] font-semibold tracking-[-0.03em]">{demo.brand}</span>
      <DemoBadge label={badge} />
    </span>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

export function DemoNav({ demo, badge, preview }: { demo: Demo; badge: string; preview?: boolean }) {
  const A = preview ? "span" : "a";
  const { nav, primaryCta } = demo.site;
  return (
    <header className={cn(wrap, "flex h-20 items-center justify-between gap-6")}>
      <BrandMark demo={demo} badge={badge} />
      <nav aria-label={demo.brand} className="hidden items-center gap-8 text-[0.95rem] text-(--d-muted) @3xl:flex">
        <A {...(preview ? {} : { href: "#offer" })} className="transition-colors hover:text-(--d-ink)">
          {nav.offer}
        </A>
        <A {...(preview ? {} : { href: "#booking" })} className="transition-colors hover:text-(--d-ink)">
          {nav.booking}
        </A>
        <A {...(preview ? {} : { href: "#visit" })} className="transition-colors hover:text-(--d-ink)">
          {nav.visit}
        </A>
      </nav>
      <A
        {...(preview ? {} : { href: "#booking" })}
        className="hidden h-11 items-center rounded-full bg-(--d-brand) px-5 text-sm font-medium text-(--d-on-brand) transition-opacity hover:opacity-90 @md:inline-flex"
      >
        {primaryCta}
      </A>
    </header>
  );
}

export function DemoHero({ demo, preview }: { demo: Demo; preview?: boolean }) {
  const H = preview ? "p" : "h1";
  const A = preview ? "span" : "a";
  const s = demo.site;
  return (
    <section className={cn(wrap, "grid gap-12 pb-16 pt-6 @4xl:grid-cols-[1.05fr_1fr] @4xl:items-center @4xl:gap-10 @4xl:pb-24 @4xl:pt-10")}>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-(--d-brand)">{s.eyebrow}</p>
        <H className="mt-5 max-w-[14ch] text-[clamp(2.5rem,7cqw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          <AccentText text={s.title} accentClassName={headlineAccent(demo.id)} />
        </H>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-(--d-muted)">{s.text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <A
            {...(preview ? {} : { href: "#booking" })}
            className="inline-flex h-13 items-center rounded-full bg-(--d-brand) px-7 font-medium text-(--d-on-brand) transition-opacity hover:opacity-90"
          >
            {s.primaryCta}
          </A>
          <A
            {...(preview ? {} : { href: "#offer" })}
            className="inline-flex h-13 items-center rounded-full px-7 font-medium ring-1 ring-(--d-line) transition-colors hover:bg-(--d-soft)"
          >
            {s.secondaryCta}
          </A>
        </div>
      </div>
      <DemoArt demo={demo} />
    </section>
  );
}

const shapes: Record<DemoId, string> = {
  cafe: "rounded-t-[999px] rounded-b-[2.5rem]",
  beauty: "rounded-full",
  auto: "rounded-[2rem]",
  dental: "rounded-[3.25rem]",
};

const patterns: Record<DemoId, CSSProperties> = {
  cafe: { backgroundImage: "radial-gradient(rgb(255 255 255 / 0.2) 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" },
  beauty: {
    backgroundImage:
      "radial-gradient(circle at 22% 24%, rgb(255 255 255 / 0.32), transparent 32%), radial-gradient(circle at 80% 78%, rgb(255 255 255 / 0.2), transparent 38%)",
  },
  auto: { backgroundImage: "repeating-linear-gradient(135deg, rgb(0 0 0 / 0.14) 0 14px, transparent 14px 28px)" },
  dental: {
    backgroundImage:
      "linear-gradient(to right, rgb(255 255 255 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.14) 1px, transparent 1px)",
    backgroundSize: "34px 34px",
  },
};

function ArtChip({ icon: Icon, text, className }: { icon: LucideIcon; text: string; className?: string }) {
  return (
    <span
      className={cn(
        "absolute flex items-center gap-2.5 rounded-full bg-(--d-card) py-2 pl-2 pr-4 text-sm font-medium text-(--d-ink) shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)] ring-1 ring-(--d-line)",
        className,
      )}
    >
      <span className="grid size-8 place-items-center rounded-full bg-(--d-brand) text-(--d-on-brand)">
        <Icon className="size-4" strokeWidth={2} />
      </span>
      {text}
    </span>
  );
}

/** Original coded artwork (no stock photos): brand-coloured shape + industry glyph. */
function DemoArt({ demo }: { demo: Demo }) {
  const Glyph = artIcons[demo.id];
  const [chipA, chipB] = demo.site.artChips;
  return (
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[32rem]" aria-hidden="true">
      <div
        className={cn("absolute inset-x-[9%] bottom-0 top-[3%] overflow-hidden", shapes[demo.id])}
        style={{
          background:
            "linear-gradient(160deg, color-mix(in oklab, var(--d-brand) 72%, white), var(--d-brand) 52%, color-mix(in oklab, var(--d-brand) 68%, black))",
        }}
      >
        <div className="absolute inset-0" style={patterns[demo.id]} />
        <div className="absolute left-1/2 top-1/2 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12 ring-1 ring-white/25" />
        <Glyph className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 text-(--d-on-brand)" strokeWidth={1.15} />
      </div>
      <ArtChip icon={Clock} text={chipA} className="left-0 top-[16%]" />
      <ArtChip icon={CalendarCheck} text={chipB} className="bottom-[9%] right-0" />
    </div>
  );
}

export function DemoHighlights({ demo, preview }: { demo: Demo; preview?: boolean }) {
  const H = preview ? "p" : "h2";
  const icons = highlightIcons[demo.id];
  return (
    <section className={wrap}>
      <div className="grid gap-3 rounded-[2rem] bg-(--d-soft) p-3 @3xl:grid-cols-3 @3xl:p-4">
        {demo.site.highlights.map((h, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={h.title} className="rounded-[1.5rem] bg-(--d-card) p-6 @3xl:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-(--d-soft) text-(--d-brand)">
                <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <H className="mt-5 text-lg font-semibold tracking-[-0.02em]">{h.title}</H>
              <p className="mt-1.5 text-(--d-muted)">{h.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function DemoOffers({ demo, preview }: { demo: Demo; preview?: boolean }) {
  const H2 = preview ? "p" : "h2";
  const H3 = preview ? "p" : "h3";
  const s = demo.site;
  return (
    <section id={preview ? undefined : "offer"} className={cn(wrap, "py-20 @4xl:py-28")}>
      <div className="grid gap-10 @4xl:grid-cols-[1fr_1.7fr] @4xl:gap-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-(--d-brand)">{s.nav.offer}</p>
          <H2 className="mt-4 text-[clamp(2rem,4.4cqw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{s.offerTitle}</H2>
          <p className="mt-4 max-w-sm text-(--d-muted)">{s.offerText}</p>
        </div>
        <ul className="grid gap-3 @2xl:grid-cols-2">
          {s.offers.map((o) => (
            <li key={o.name} className="flex flex-col gap-2 rounded-[1.4rem] bg-(--d-card) p-5 ring-1 ring-(--d-line)">
              <div className="flex items-start justify-between gap-3">
                <H3 className="font-semibold tracking-[-0.02em]">{o.name}</H3>
                {o.tag && (
                  <span className="shrink-0 rounded-full bg-(--d-soft) px-2.5 py-0.5 text-xs font-medium text-(--d-brand)">{o.tag}</span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-(--d-muted)">{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Contact block with obvious placeholders — a demo never shows real addresses or numbers. */
export function DemoVisit({
  demo,
  placeholders,
}: {
  demo: Demo;
  placeholders: { addressLabel: string; address: string; phoneLabel: string; phone: string; hoursLabel: string; hours: string };
}) {
  const s = demo.site;
  const rows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: MapPin, label: placeholders.addressLabel, value: placeholders.address },
    { icon: Phone, label: placeholders.phoneLabel, value: placeholders.phone },
    { icon: Clock, label: placeholders.hoursLabel, value: placeholders.hours },
  ];
  return (
    <section id="visit" className={cn(wrap, "py-20 @4xl:py-28")}>
      <div className="grid gap-8 @4xl:grid-cols-[1fr_1.15fr] @4xl:items-stretch">
        <div className="flex flex-col">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-(--d-brand)">{s.nav.visit}</p>
          <h2 className="mt-4 text-[clamp(2rem,4.4cqw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{s.visitTitle}</h2>
          <p className="mt-4 max-w-sm text-(--d-muted)">{s.visitText}</p>
          <dl className="mt-8 space-y-3">
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 rounded-[1.25rem] bg-(--d-card) p-4 ring-1 ring-(--d-line)">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--d-soft) text-(--d-brand)">
                  <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm text-(--d-muted)">{label}</dt>
                  <dd className="font-medium underline decoration-(--d-line) decoration-dashed decoration-2 underline-offset-[6px]">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[2rem] ring-1 ring-(--d-line)" aria-hidden="true">
          <MapArt tone={demo.scheme} />
          <span className="absolute left-1/2 top-[46%] grid size-14 -translate-x-1/2 -translate-y-full place-items-center rounded-full bg-(--d-brand) text-(--d-on-brand) shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)]">
            <MapPin className="size-6" strokeWidth={2} />
          </span>
        </div>
      </div>
    </section>
  );
}

export function DemoFooter({ demo, badge, disclaimer }: { demo: Demo; badge: string; disclaimer: string }) {
  return (
    <footer className="border-t border-(--d-line)">
      <div className={cn(wrap, "flex flex-col gap-5 py-10 @3xl:flex-row @3xl:items-center @3xl:justify-between")}>
        <BrandMark demo={demo} badge={badge} />
        <p className="max-w-xl text-sm text-(--d-muted) @3xl:text-right">{disclaimer}</p>
      </div>
    </footer>
  );
}

/** Root wrapper: palette variables + container for container-query layout. */
export function DemoRoot({ demo, children, className }: { demo: Demo; children: ReactNode; className?: string }) {
  return (
    <div style={demoVars(demo)} className={cn("@container bg-(--d-surface) text-(--d-ink)", className)}>
      {children}
    </div>
  );
}
