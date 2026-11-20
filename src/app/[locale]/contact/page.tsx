import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/config/site";
import { getServices } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { JsonLd, localBusinessSchema } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "contact", title: t.meta.contact.title, description: t.meta.contact.description });
}

function MapArt() {
  return (
    <svg viewBox="0 0 400 240" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="240" fill="#eef1f4" />
      <path d="M0 170 C 80 150, 140 200, 220 185 S 340 150, 400 165 V240 H0Z" fill="#d6e6f3" />
      <g stroke="#fff" strokeLinecap="round" fill="none">
        <path d="M-10 60 L410 95" strokeWidth="9" />
        <path d="M60 -10 L120 250" strokeWidth="7" />
        <path d="M250 -10 L210 250" strokeWidth="9" />
        <path d="M-10 130 L410 120" strokeWidth="5" />
        <path d="M330 -10 L360 250" strokeWidth="5" />
        <path d="M160 -10 C 170 60, 150 120, 175 250" strokeWidth="4" />
      </g>
      <g fill="#e2e6ec">
        <rect x="132" y="70" width="60" height="36" rx="6" />
        <rect x="262" y="40" width="54" height="44" rx="6" />
        <rect x="20" y="78" width="34" height="40" rx="6" />
        <rect x="262" y="104" width="60" height="30" rx="6" />
      </g>
    </svg>
  );
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const c = t.contact;
  const services = getServices(locale);

  const channels = [
    { icon: Mail, label: c.channels.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: c.channels.phone, value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: MessageCircle, label: c.channels.whatsapp, value: c.channels.whatsappText, href: siteConfig.whatsapp, external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.contact, href: href(locale, "contact") },
        ]}
      />

      <section className="pb-20 md:pb-28" aria-label={c.form.title}>
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {channels.map((ch, i) => (
              <Reveal key={ch.label} delay={i * 0.05}>
                <a
                  href={ch.href}
                  {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 rounded-[1.5rem] bg-mist p-5 ring-1 ring-line transition hover:bg-white hover:shadow-card"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ink ring-1 ring-line transition-colors group-hover:bg-ink group-hover:text-white">
                    <ch.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm text-muted">{ch.label}</span>
                    <span className="block text-lg font-semibold tracking-tight text-ink">{ch.value}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <a
                href={siteConfig.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-60 overflow-hidden rounded-[1.5rem] ring-1 ring-line"
              >
                <MapArt />
                <span className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full">
                  <span className="relative grid size-12 place-items-center rounded-full bg-accent text-white shadow-glow">
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
                    <MapPin className="relative size-5" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
                  <span>
                    <span className="block text-xs text-muted">{c.channels.office}</span>
                    <span className="block text-sm font-semibold text-ink">{c.address}</span>
                  </span>
                  <span className="shrink-0 text-xs font-medium text-ink underline underline-offset-4">{c.channels.map}</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-center gap-4 rounded-[1.5rem] bg-mist p-5 ring-1 ring-line">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-line">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">{c.channels.hours}</span>
                  <span className="block font-semibold text-ink">{c.channels.hoursValue}</span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="rounded-[1.5rem] bg-ink p-7 text-white">
                <p className="font-semibold">{c.next.title}</p>
                <ol className="mt-5 space-y-4">
                  {c.next.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 font-mono text-xs">{i + 1}</span>
                      <span className="text-white/75">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05} className="lg:col-span-7">
            <div id="brief" className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-black/[0.06] md:p-10">
              <h2 className="text-[1.75rem] font-semibold tracking-[-0.035em] text-ink">{c.form.title}</h2>
              <p className="mt-2 text-muted">{c.form.subtitle}</p>
              <div className="mt-8">
                <ContactForm
                  locale={locale}
                  labels={c.form}
                  services={[...services.map((s) => ({ value: s.id, label: s.shortTitle })), { value: "other", label: t.form.otherService }]}
                  budgets={t.form.budgetOptions}
                  timelines={t.form.timelineOptions}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Faq />

      <JsonLd
        data={[
          {
            "@type": "ContactPage",
            name: t.meta.contact.title,
            description: t.meta.contact.description,
            url: absoluteUrl(href(locale, "contact")),
          },
          localBusinessSchema(locale, c.address, t.meta.contact.description),
        ]}
      />
    </>
  );
}
