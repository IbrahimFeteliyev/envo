import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  HardHat,
  MapPin,
  Megaphone,
  Phone,
  Plus,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { DemoProps } from "../types";
import { MAX_HEIGHT, PLATFORMS, SERVICE_RANGES, content, fill, floorsFor, type Copy } from "./content";
import { inter, interTight } from "./fonts";
import { Header } from "./header";
import { HeightPicker, type PickerItem } from "./height-picker";
import { HeroScene } from "./hero-scene";
import { s } from "./styles";
import { OrderLink, OrderProvider } from "./order-context";
import { OrderForm } from "./order-form";
import { RevealObserver } from "./reveal-observer";
import { Skyline } from "./skyline";
import { Eyebrow, SectionHeading, Wordmark, reveal } from "./ui";

const ROOT_ID = "lr-root";
const SERVICE_ICONS: LucideIcon[] = [Building2, Sparkles, Megaphone, Wrench, HardHat];
const CONTACT_ICONS: LucideIcon[] = [Phone, MapPin, Clock];

const delay = (ms: number) => ({ "--lr-d": `${ms}ms` }) as CSSProperties;

const btnGold =
  "group inline-flex items-center justify-center gap-2.5 rounded-full bg-(--lr-gold) font-semibold text-(--lr-ink) transition-all duration-500 hover:bg-(--lr-gold-2) hover:shadow-[0_12px_40px_-12px_rgb(232_181_58/0.8)]";
const btnOutline =
  "group inline-flex items-center justify-center gap-2.5 rounded-full border border-(--lr-ink)/15 bg-white/60 font-medium text-(--lr-ink) transition-colors hover:border-(--lr-ink)/40";

/**
 * Equipment-rental demo: a one-page condensation of a truck-mounted aerial
 * platform rental site — hero, height finder, fleet, services, ordering steps,
 * FAQ and a simulated order request. Generic copy, no real contacts.
 */
export default function LiftRentalDemo({ locale, requestHref, labels }: DemoProps) {
  const c = content[locale];
  const heights = PLATFORMS.map((p) => p.height);

  const pickerItems: PickerItem[] = PLATFORMS.map((p, i) => ({
    height: p.height,
    floors: floorsFor(p.height),
    tagline: c.fleet.items[i].tagline,
    uses: c.fleet.items[i].uses,
  }));

  return (
    <div id={ROOT_ID} className={`${inter.variable} ${interTight.variable} ${s.root}`}>
      <OrderProvider>
        <Header brand={c.brand} badge={labels.badge} copy={c.header} />
        <Hero c={c} />

        {/* Marquee of services (decorative; the services are listed below) */}
        <div aria-hidden="true" className="border-y border-(--lr-ink)/[0.06] bg-(--lr-paper)">
          <div className={`${s.marqueeMask} relative flex overflow-hidden py-8 md:py-10`}>
            <div className={s.marquee}>
              {[0, 1].map((copyIndex) => (
                <ul key={copyIndex} className="flex shrink-0 items-center">
                  {c.services.items.map((item) => (
                    <li key={item.title} className="flex items-center whitespace-nowrap">
                      <span className={`${s.display} px-8 text-3xl font-medium tracking-tight text-(--lr-ink)/90 md:text-5xl`}>{item.title}</span>
                      <span className="size-2 rotate-45 bg-(--lr-gold)" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* Height finder */}
        <section aria-labelledby="lr-picker-title" className="relative bg-(--lr-paper-2) py-24 md:py-32">
          <div className={s.container}>
            <SectionHeading id="picker" titleId="lr-picker-title" eyebrow={c.picker.eyebrow} title={c.picker.title} lead={c.picker.lead} />
            <div {...reveal(120)} className="mt-14 md:mt-16">
              <HeightPicker
                items={pickerItems}
                initial={35}
                labels={{
                  group: c.picker.group,
                  reachBefore: c.picker.reachBefore,
                  reachUnit: c.picker.reachUnit,
                  reachAfter: c.picker.reachAfter,
                  idealFor: c.picker.idealFor,
                  order: c.picker.order,
                  fleetLink: c.picker.fleetLink,
                  sceneLabel: c.picker.sceneLabel,
                  unit: c.unit,
                }}
              />
            </div>
          </div>
        </section>

        <Fleet c={c} />
        <Services c={c} />
        <Process c={c} />
        <Faq c={c} />

        {/* Order request */}
        <section aria-labelledby="lr-order-title" className="bg-(--lr-paper) px-3 py-16 md:px-6 md:py-24">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-(--lr-ink)/[0.06] bg-(--lr-paper-2) px-4 py-14 sm:px-8 md:rounded-[3rem] md:px-12 md:py-20 lg:px-16">
            <div aria-hidden="true" className="pointer-events-none absolute top-full left-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--lr-gold)/30 blur-[140px]" />
            <div aria-hidden="true" className={`${s.grid} pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]`} />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
              <div id="order" className={`${s.anchor} px-1 lg:col-start-1 lg:row-start-1`}>
                <div {...reveal()}>
                  <Eyebrow>{c.order.eyebrow}</Eyebrow>
                </div>
                <h2
                  id="lr-order-title"
                  {...reveal(80)}
                  className={`${s.display} mt-5 text-5xl leading-[1] font-semibold tracking-[-0.04em] text-balance text-(--lr-ink) md:text-7xl`}
                >
                  {c.order.title}
                </h2>
                <p {...reveal(160)} className="mt-6 max-w-md text-lg leading-relaxed text-(--lr-stone)">
                  {c.order.lead}
                </p>
              </div>

              <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <OrderForm
                  copy={c.form}
                  heights={heights}
                  unit={c.unit}
                  badge={labels.badge}
                  requestHref={requestHref}
                  requestLabel={labels.request}
                />
              </div>

              <div className="grid content-start gap-5 sm:grid-cols-2 lg:col-start-1 lg:row-start-2 lg:grid-cols-1">
                <div {...reveal(100)} className="rounded-3xl border border-(--lr-ink)/[0.08] bg-white/70 p-7">
                  <h3 className="text-xs font-semibold tracking-[0.22em] text-(--lr-gold-3) uppercase">{c.order.tipsTitle}</h3>
                  <ul className="mt-5 space-y-3.5">
                    {c.order.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-3 text-(--lr-ink)/85">
                        <Check className="mt-0.5 size-5 shrink-0 text-(--lr-gold-3)" aria-hidden="true" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <div {...reveal(160)} className="rounded-3xl border border-dashed border-(--lr-ink)/20 p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xs font-semibold tracking-[0.22em] text-(--lr-gold-3) uppercase">{c.order.contactTitle}</h3>
                    <DemoPill label={labels.badge} />
                  </div>
                  <ContactList c={c} className="mt-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-(--lr-ink)/[0.06] bg-(--lr-paper) pt-16 md:pt-20">
          <div className={`${s.container} grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
            <div>
              <Wordmark brand={c.brand} badge={labels.badge} />
              <p className="mt-5 max-w-xs text-(--lr-smoke)">{c.footer.tagline}</p>
              <a href="#order" className={`${btnGold} mt-7 px-5 py-3 text-sm`}>
                {c.header.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <nav aria-label={c.footer.navTitle}>
              <p className="text-xs font-medium tracking-[0.2em] text-(--lr-smoke) uppercase">{c.footer.navTitle}</p>
              <ul className="mt-6 space-y-3">
                {c.header.nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-(--lr-ink)/80 transition-colors hover:text-(--lr-gold-3)">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-(--lr-smoke) uppercase">{c.footer.fleetTitle}</p>
              <ul className="mt-6 space-y-3">
                {PLATFORMS.map((p) => (
                  <li key={p.height}>
                    <OrderLink height={p.height} className="text-(--lr-ink)/80 transition-colors hover:text-(--lr-gold-3)">
                      {fill(c.fleet.name, p.height)}
                    </OrderLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <p className="text-xs font-medium tracking-[0.2em] text-(--lr-smoke) uppercase">{c.footer.contactTitle}</p>
                <DemoPill label={labels.badge} />
              </div>
              <ContactList c={c} className="mt-6" />
            </div>
          </div>

          <div className={`${s.container} mt-14 md:mt-16`}>
            <div className="flex flex-col gap-5 border-t border-(--lr-ink)/10 pt-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm leading-relaxed text-(--lr-stone)">{labels.disclaimer}</p>
                <p className="mt-2 text-xs text-(--lr-smoke)">{c.footer.siteNote}</p>
              </div>
              <Link
                href={requestHref}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-(--lr-ink) px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-(--lr-ink)/85 md:self-auto"
              >
                {labels.request}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Skyline />
        </footer>
      </OrderProvider>
      <RevealObserver rootId={ROOT_ID} />
    </div>
  );
}

function DemoPill({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-(--lr-gold)/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-(--lr-gold-3) uppercase ring-1 ring-(--lr-gold)/50">
      {label}
    </span>
  );
}

function ContactList({ c, className = "" }: { c: Copy; className?: string }) {
  return (
    <ul className={`space-y-3.5 text-sm ${className}`}>
      {c.order.contacts.map((item, i) => {
        const Icon = CONTACT_ICONS[i] ?? Phone;
        return (
          <li key={item.label} className="flex items-center gap-3">
            <Icon className="size-4 shrink-0 text-(--lr-gold-3)" aria-hidden="true" />
            <span className="text-(--lr-smoke)">{item.label}:</span>
            <span className="font-medium text-(--lr-ink)/85 italic">{item.value}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Hero({ c }: { c: Copy }) {
  const h = c.hero;
  return (
    <section aria-labelledby="lr-hero-title" className="relative overflow-hidden bg-(--lr-paper) pt-12 md:pt-20">
      <div aria-hidden="true" className={`${s.grid} pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]`} />
      <div aria-hidden="true" className="pointer-events-none absolute top-[10%] right-[-10%] size-[640px] rounded-full bg-(--lr-gold)/[0.09] blur-[140px]" />

      <div className={`${s.container} relative grid items-end gap-12 pb-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-20`}>
        <div className="lg:pb-10">
          <div className={s.rise} style={delay(80)}>
            <Eyebrow>{h.eyebrow}</Eyebrow>
          </div>
          <h1
            id="lr-hero-title"
            className={`${s.display} mt-7 text-[clamp(2.75rem,6.6vw,6rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-(--lr-ink)`}
          >
            <span className={s.lineMask}>
              <span className={`${s.rise} block`} style={delay(150)}>
                {h.titleA}
              </span>
            </span>
            <span className={s.lineMask}>
              <span className={`${s.rise} ${s.goldText} block pb-[0.06em]`} style={delay(260)}>
                {h.titleB}
              </span>
            </span>
            <span className={s.lineMask}>
              <span className={`${s.rise} block`} style={delay(370)}>
                {h.titleC}
              </span>
            </span>
          </h1>
          <p className={`${s.rise} mt-8 max-w-lg text-lg leading-relaxed text-(--lr-stone) md:text-xl`} style={delay(520)}>
            {h.lead}
          </p>
          <div className={`${s.rise} mt-10 flex flex-wrap gap-3`} style={delay(640)}>
            <a href="#order" className={`${btnGold} px-8 py-5 text-base`}>
              {h.primary}
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#picker" className={`${btnOutline} px-7 py-5 text-base`}>
              {h.secondary}
            </a>
          </div>
        </div>

        <div className="relative -mx-2 md:mx-0">
          <HeroScene unit={c.unit} />
        </div>
      </div>

      {/* Equipment figures (generic specs, no business claims) */}
      <div className="relative border-t border-(--lr-ink)/[0.06]">
        <h2 className="sr-only">{h.factsLabel}</h2>
        <dl className={`${s.container} grid grid-cols-2 lg:grid-cols-4`}>
          {h.facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col border-(--lr-ink)/[0.06] py-7 md:py-9 ${i % 2 === 1 ? "border-l pl-6 md:pl-10" : ""} ${
                i >= 2 ? "border-t lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
            >
              <dt className="order-2 mt-2 text-sm text-(--lr-smoke)">{f.label}</dt>
              <dd className={`${s.display} text-4xl font-semibold tracking-tight text-(--lr-ink) tabular-nums md:text-5xl`}>
                {f.value}
                {f.unit && <span className="ml-1 text-2xl text-(--lr-gold-3) md:text-3xl">{f.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Fleet({ c }: { c: Copy }) {
  const f = c.fleet;
  return (
    <section aria-labelledby="lr-fleet-title" className="bg-(--lr-paper) py-24 md:py-32">
      <div className={s.container}>
        <SectionHeading id="fleet" titleId="lr-fleet-title" eyebrow={f.eyebrow} title={f.title} lead={f.lead} />

        <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {PLATFORMS.map((p, i) => {
            const item = f.items[i];
            // Height gauge: the gold bar rises in the empty area above the text, proportional to the working height.
            const bar = 6 + (p.height / MAX_HEIGHT) * 86;
            return (
              <li key={p.height} {...reveal(i * 80)}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--lr-ink)/[0.07] bg-(--lr-paper-2) transition-colors duration-500 hover:border-(--lr-gold)/60">
                  <div className="flex min-h-36 flex-1 flex-col sm:min-h-44 xl:min-h-56">
                    <p className="px-4 pt-4 text-xs text-(--lr-smoke) sm:px-5 sm:pt-5 md:px-6 md:pt-6">
                      ≈ {floorsFor(p.height)} {f.floors}
                    </p>
                    <div aria-hidden="true" className="relative flex-1">
                      <span
                        className="absolute inset-x-0 bottom-0 origin-bottom bg-linear-to-t from-(--lr-gold)/25 to-(--lr-gold)/0 transition-transform duration-700 group-hover:scale-y-105"
                        style={{ height: `${bar}%` }}
                      />
                      <span
                        className="absolute inset-x-0 h-0.5 bg-(--lr-gold) transition-transform duration-700 group-hover:-translate-y-1"
                        style={{ bottom: `${bar}%` }}
                      />
                    </div>
                  </div>

                  <div className="relative bg-(--lr-gold)/25 px-4 pb-4 sm:px-5 sm:pb-5 md:px-6 md:pb-6">
                    <h3 className={`${s.display} text-5xl font-semibold tracking-tighter text-(--lr-ink) tabular-nums sm:text-6xl`}>
                      {p.height}
                      <span className="ml-0.5 text-2xl text-(--lr-gold-3)">{c.unit}</span>
                      <span className="sr-only"> — {fill(f.name, p.height)}</span>
                    </h3>
                    <p className="mt-2 min-h-[3lh] text-sm leading-snug text-(--lr-ink)/75">{item.tagline}</p>
                    <dl className="mt-4 space-y-1.5 border-t border-(--lr-ink)/10 pt-3 text-xs">
                      <div className="flex flex-wrap justify-between gap-x-2">
                        <dt className="text-(--lr-smoke)">{f.outreach}</dt>
                        <dd className="font-semibold text-(--lr-ink) tabular-nums">
                          {p.outreach} {c.unit}
                        </dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-2">
                        <dt className="text-(--lr-smoke)">{f.load}</dt>
                        <dd className="font-semibold text-(--lr-ink) tabular-nums">
                          {p.load} {c.kg}
                        </dd>
                      </div>
                    </dl>
                    <OrderLink
                      height={p.height}
                      ariaLabel={fill(f.orderAria, p.height)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-(--lr-ink) px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--lr-gold) hover:text-(--lr-ink)"
                    >
                      {f.order}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </OrderLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div {...reveal()} className="mt-10 grid gap-6 rounded-3xl border border-(--lr-ink)/[0.07] p-7 md:mt-14 md:grid-cols-[1fr_2fr] md:p-12">
          <h3 className="flex items-center gap-3 self-start text-xs font-semibold tracking-[0.22em] text-(--lr-gold-3) uppercase">
            <span className="h-px w-8 bg-(--lr-gold)" aria-hidden="true" />
            {f.howToChoose}
          </h3>
          <div>
            <p className="text-lg leading-relaxed text-(--lr-ink)/80">{f.howToChooseText}</p>
            <p className="mt-8 text-xs font-medium tracking-[0.2em] text-(--lr-smoke) uppercase">{f.included}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {f.includedItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 rounded-full bg-(--lr-gold)/15 px-4 py-2 text-sm font-medium text-(--lr-ink) ring-1 ring-(--lr-gold)/40">
                  <Check className="size-4 text-(--lr-gold-3)" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ c }: { c: Copy }) {
  const sv = c.services;
  return (
    <section aria-labelledby="lr-services-title" className="bg-(--lr-paper-2) py-24 md:py-32">
      <div className={s.container}>
        <SectionHeading id="services" titleId="lr-services-title" eyebrow={sv.eyebrow} title={sv.title} lead={sv.lead} />

        <ul className="mt-14 grid border-t border-(--lr-ink)/10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {sv.items.map((item, i) => {
            const Icon = SERVICE_ICONS[i] ?? HardHat;
            const [min, max] = SERVICE_RANGES[i] ?? [15, 65];
            return (
              <li
                key={item.title}
                {...reveal(i * 70)}
                className="group relative flex min-h-72 flex-col justify-between overflow-hidden border-b border-(--lr-ink)/10 p-7 md:p-10 md:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-white/70 transition-transform duration-700 group-hover:scale-y-100" />
                <span className="relative flex items-start justify-between">
                  <span className={`${s.display} text-sm font-medium text-(--lr-stone) tabular-nums transition-colors duration-500 group-hover:text-(--lr-gold-3)`}>
                    0{i + 1}
                  </span>
                  <Icon className="size-6 text-(--lr-ink)/30 transition-colors duration-500 group-hover:text-(--lr-gold-3)" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="relative mt-10">
                  <h3 className={`${s.display} text-3xl font-semibold tracking-tight text-(--lr-ink)`}>{item.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-(--lr-stone)">{item.short}</p>
                  <p className="mt-6 inline-flex flex-wrap items-center gap-x-2 rounded-full border border-(--lr-ink)/10 bg-(--lr-paper)/70 px-3.5 py-1.5 text-xs">
                    <span className="text-(--lr-smoke)">{sv.recommended}</span>
                    <span className="font-semibold text-(--lr-ink) tabular-nums">
                      {min}–{max} {c.unit}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
          <li {...reveal(sv.items.length * 70)} className="border-b border-(--lr-ink)/10">
            <a
              href="#order"
              className="group flex h-full min-h-72 flex-col justify-between bg-(--lr-gold) p-7 text-(--lr-ink) transition-colors duration-500 hover:bg-(--lr-gold-2) md:p-10"
            >
              <ArrowUpRight className="ml-auto size-6 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              <span>
                <span className={`${s.display} block text-3xl font-semibold tracking-tight`}>{sv.ctaTitle}</span>
                <span className="mt-3 block font-medium">{sv.ctaText}</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Process({ c }: { c: Copy }) {
  const p = c.process;
  return (
    <>
      <section aria-labelledby="lr-process-title" className="bg-(--lr-paper) pt-24 pb-16 md:pt-32 md:pb-20">
        <div className={s.container}>
          <SectionHeading id="process" titleId="lr-process-title" eyebrow={p.eyebrow} title={p.title} />
          <ol className="mt-14 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
            {p.steps.map((step, i) => (
              <li key={step.title} {...reveal(i * 120)} className="relative rounded-3xl bg-(--lr-paper-2) p-8 md:p-10">
                <span aria-hidden="true" className={`${s.display} text-7xl leading-none font-semibold tracking-tighter text-(--lr-ink)/10`}>
                  {i + 1}
                </span>
                <h3 className={`${s.display} mt-10 text-2xl font-semibold tracking-tight text-(--lr-ink)`}>{step.title}</h3>
                <p className="mt-3 leading-relaxed text-(--lr-stone)">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="lr-why-title" className="bg-(--lr-paper) pt-8 pb-24 md:pb-32">
        <div className={s.container}>
          <SectionHeading titleId="lr-why-title" eyebrow={p.whyEyebrow} title={p.whyTitle} />
          <ul className="mt-14 grid gap-x-10 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
            {p.why.map((item, i) => (
              <li key={item.title} {...reveal(i * 100)} className="border-t-2 border-(--lr-gold)/70 pt-7">
                <h3 className={`${s.display} text-xl font-semibold tracking-tight text-(--lr-ink)`}>{item.title}</h3>
                <p className="mt-3 leading-relaxed text-(--lr-smoke)">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function Faq({ c }: { c: Copy }) {
  const f = c.faq;
  return (
    <section aria-labelledby="lr-faq-title" className="bg-(--lr-paper-2) py-24 md:py-32">
      <div className={`${s.container} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-14`}>
        <div>
          <SectionHeading id="faq" titleId="lr-faq-title" eyebrow={f.eyebrow} title={f.title} />
          <div {...reveal(200)} className="mt-8">
            <p className="text-(--lr-stone)">{f.more}</p>
            <a href="#order" className={`${btnGold} mt-5 px-6 py-3.5 text-sm`}>
              {f.cta}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="border-t border-(--lr-ink)/10">
          {f.items.map((item, i) => (
            <details key={item.q} {...reveal(i * 60)} className={`${s.faqItem} group border-b border-(--lr-ink)/10`}>
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 md:py-7">
                <h3 className={`${s.display} text-lg font-medium tracking-tight text-(--lr-ink) md:text-xl`}>{item.q}</h3>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-(--lr-ink)/15 transition-colors group-hover:border-(--lr-ink)/40">
                  <Plus className={`${s.faqIcon} size-4`} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-3xl pr-4 pb-7 leading-relaxed text-(--lr-stone) md:pr-14">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
