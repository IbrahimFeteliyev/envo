import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { DemoGrid } from "@/components/sections/demo-gallery";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { ServiceVisual } from "@/components/visuals/service-visual";
import { getService, getServices, getSlugsFor } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { JsonLd, serviceSchema } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  const locale = await rootLocale();
  return getServices(isLocale(locale) ? locale : "az").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = getService(locale, slug);
  if (!service) return {};
  return buildMetadata({
    locale,
    route: "services",
    slugs: getSlugsFor("services", service.id),
    title: service.metaTitle,
    description: service.metaDescription,
  });
}

const tone: Record<string, { chip: string }> = {
  sky: { chip: "bg-sky text-sky-ink" },
  peach: { chip: "bg-peach text-peach-ink" },
  lilac: { chip: "bg-lilac text-lilac-ink" },
  mint: { chip: "bg-mint text-mint-ink" },
};

/**
 * The slug is URL data: reading it inside <Suspense> keeps the route's App Shell
 * shareable for instant navigations (every slug is still fully prerendered).
 */
export default function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-[80svh]" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: Pick<PageProps<"/[locale]/services/[slug]">, "params">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const service = getService(locale, slug);
  if (!service) notFound();

  const sd = t.serviceDetail;
  const url = href(locale, "services", service.slug);
  const others = getServices(locale).filter((s) => s.id !== service.id);
  const tc = tone[service.tone];
  const isWeb = service.id === "web";

  return (
    <>
      <PageHero
        eyebrow={service.shortTitle}
        title={service.title}
        subtitle={service.tagline}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
          { name: service.shortTitle, href: url },
        ]}
        aside={
          <div className="rounded-[1.75rem] bg-white p-6 shadow-card ring-1 ring-black/[0.05]">
            <p className="text-xl font-semibold tracking-tight text-ink">{sd.asideTitle}</p>
            <p className="mt-2 text-sm text-muted">{sd.pricingNote}</p>
            <ButtonLink href={briefHref(locale, { service: service.id })} variant="accent" arrow className="mt-5 w-full justify-between">
              {t.cta.getQuote}
            </ButtonLink>
            {isWeb && (
              <ButtonLink
                href={briefHref(locale, { service: "web", request: "demo" })}
                variant="secondary"
                arrow
                className="mt-2.5 w-full justify-between"
              >
                {t.cta.requestDemo}
              </ButtonLink>
            )}
          </div>
        }
      />

      {/* Visual + intro */}
      <section className="pb-8">
        <div className="container-x">
          <Reveal>
            <ServiceVisual id={service.id} tone={service.tone} wide className="aspect-[4/3] w-full rounded-[2.25rem] md:aspect-[21/9]" />
          </Reveal>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-[1.45rem] leading-[1.45] tracking-[-0.02em] text-ink md:text-[1.75rem]">{service.intro}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="eyebrow text-subtle">{sd.deliverablesTitle}</p>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-body">
                    <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", tc.chip)}>
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <Section>
        <div className="container-x">
          <SectionHeader eyebrow={sd.featuresEyebrow} title={sd.featuresTitle} />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line ring-1 ring-line md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <StaggerItem key={f.title} className="group bg-white p-8 transition-colors duration-500 hover:bg-mist">
                <span className={cn("grid size-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", tc.chip)}>
                  <Icon name={f.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">{f.title}</h3>
                <p className="mt-2 text-muted">{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Website service: initial demo + sample sites */}
      {isWeb && (
        <Section className="bg-mist">
          <div className="container-x">
            <SectionHeader
              eyebrow={sd.demoEyebrow}
              title={sd.demoTitle}
              subtitle={sd.demoText}
              action={
                <ButtonLink href={href(locale, "demos")} variant="secondary" arrow>
                  {t.cta.viewDemos}
                </ButtonLink>
              }
            />
            <div className="mt-14">
              <DemoGrid locale={locale} t={t} />
            </div>
          </div>
        </Section>
      )}

      <Section className="pb-0!">
        <div className="container-x">
          <Reveal>
            <h2 className="eyebrow text-subtle">{sd.stackTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {service.stack.map((s) => (
                <li key={s} className="rounded-full bg-white px-4 py-2 font-mono text-sm text-body ring-1 ring-line">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Process steps={service.process} eyebrow={sd.processEyebrow} title={sd.processTitle} subtitle={service.excerpt} />

      <Faq items={service.faqs} title={sd.faqTitle} />

      {/* Other services */}
      <Section className="pt-0!">
        <div className="container-x">
          <p className="eyebrow text-subtle">{sd.otherServices}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.id}
                href={href(locale, "services", o.slug)}
                className="group flex items-center gap-4 rounded-[1.5rem] bg-mist p-5 ring-1 ring-line transition hover:bg-white hover:shadow-card"
              >
                <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", tone[o.tone].chip)}>
                  <Icon name={o.icon} className="size-6" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink">{o.shortTitle}</span>
                  <span className="line-clamp-1 text-sm text-muted">{o.navText}</span>
                </span>
                <ArrowUpRight className="size-5 text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <CtaBlock />
      <JsonLd data={serviceSchema(service, url, locale)} />
    </>
  );
}
