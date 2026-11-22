import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LayoutTemplate, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/config/site";
import { getDemos, getServices } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { isLeadCaptureEnabled } from "@/lib/lead-capture";
import { JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "contact", title: t.meta.contact.title, description: t.meta.contact.description });
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const c = t.contact;
  const services = getServices(locale);
  const demos = getDemos(locale);
  const { email, phone, phoneHref, whatsapp, address } = siteConfig;

  // Direct channels appear only once Envo has confirmed them in siteConfig.
  const channels = [
    email && { icon: Mail, label: c.channels.email, value: email, href: `mailto:${email}` },
    phone && phoneHref && { icon: Phone, label: c.channels.phone, value: phone, href: phoneHref },
    whatsapp && { icon: MessageCircle, label: c.channels.whatsapp, value: c.channels.whatsappText, href: whatsapp, external: true },
    address?.mapUrl && {
      icon: MapPin,
      label: c.channels.office,
      value: [address.street, address.city].join(", "),
      href: address.mapUrl,
      external: true,
    },
  ].filter((ch): ch is Exclude<typeof ch, null | undefined | false | ""> => Boolean(ch));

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
            {channels.length > 0 && (
              <Reveal>
                <p className="eyebrow mb-4 text-subtle">{c.channels.title}</p>
                <div className="space-y-4">
                  {channels.map((ch) => (
                    <a
                      key={ch.label}
                      href={ch.href}
                      {...("external" in ch && ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.05}>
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

            <Reveal delay={0.1}>
              <Link
                href={href(locale, "demos")}
                className="group flex items-center gap-5 rounded-[1.5rem] bg-mist p-5 ring-1 ring-line transition hover:bg-white hover:shadow-card"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ink ring-1 ring-line transition-colors group-hover:bg-ink group-hover:text-white">
                  <LayoutTemplate className="size-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold tracking-tight text-ink">{c.demoCard.title}</span>
                  <span className="block text-sm text-muted">{c.demoCard.text}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.05} className="lg:col-span-7">
            <div id="brief" className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-black/[0.06] md:p-10">
              <h2 className="text-[1.75rem] font-semibold tracking-[-0.035em] text-ink">{c.form.title}</h2>
              <p className="mt-2 text-muted">{c.form.subtitle}</p>
              <div className="mt-8">
                <ContactForm
                  locale={locale}
                  enabled={isLeadCaptureEnabled()}
                  labels={c.form}
                  topics={c.form.topicOptions}
                  industries={[...demos.map((d) => ({ value: d.id, label: d.industry })), { value: "other", label: c.form.industryOther }]}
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
        data={{
          "@type": "ContactPage",
          name: t.meta.contact.title,
          description: t.meta.contact.description,
          url: absoluteUrl(href(locale, "contact")),
        }}
      />
    </>
  );
}
