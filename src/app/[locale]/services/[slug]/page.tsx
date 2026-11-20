import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarClock, Check, Wallet } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { ProjectCard } from "@/components/cards/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { ServiceVisual } from "@/components/visuals/project-visual";
import { getProjects, getService, getServices, getSlugsFor } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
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

const tone: Record<string, { chip: string; soft: string }> = {
  sky: { chip: "bg-sky text-sky-ink", soft: "bg-sky" },
  peach: { chip: "bg-peach text-peach-ink", soft: "bg-peach" },
  lilac: { chip: "bg-lilac text-lilac-ink", soft: "bg-lilac" },
  mint: { chip: "bg-mint text-mint-ink", soft: "bg-mint" },
};

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const service = getService(locale, slug);
  if (!service) notFound();

  const sd = t.serviceDetail;
  const url = href(locale, "services", service.slug);
  const related = getProjects(locale, { service: service.id });
  const others = getServices(locale).filter((s) => s.id !== service.id);
  const tc = tone[service.tone];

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
            <dl className="grid grid-cols-2 gap-5">
              <div>
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <Wallet className="size-4" aria-hidden="true" />
                  {t.common.startingFrom}
                </dt>
                <dd className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                  {service.pricing.from}
                  {t.common.from}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <CalendarClock className="size-4" aria-hidden="true" />
                  {t.common.timeline}
                </dt>
                <dd className="mt-1.5 text-xl font-semibold tracking-tight text-ink">{service.pricing.timeline}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-subtle">{sd.pricingNote}</p>
            <ButtonLink href={`${href(locale, "contact")}?service=${service.id}#brief`} variant="accent" arrow className="mt-5 w-full justify-between">
              {t.cta.getQuote}
            </ButtonLink>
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

      {/* Benefits */}
      <section className="px-3 md:px-5">
        <div className={cn("rounded-[2.5rem] py-16 md:py-20", tc.soft)}>
          <div className="container-x">
            <Reveal>
              <span className="eyebrow block text-muted">{sd.benefitsEyebrow}</span>
              <h2 className="mt-4 max-w-3xl text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] md:text-[2.5rem]">
                <AccentText text={sd.benefitsTitle} />
              </h2>
            </Reveal>
            <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
              {service.benefits.map((b) => (
                <StaggerItem key={b.label} className="border-t border-ink/15 pt-6">
                  <p className="text-[3.5rem] font-semibold leading-none tracking-[-0.05em] text-ink md:text-[4.5rem]">{b.value}</p>
                  <p className="mt-3 text-body">{b.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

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

      {related.length > 0 && (
        <Section>
          <div className="container-x">
            <SectionHeader eyebrow={sd.relatedEyebrow} title={sd.relatedTitle} />
            <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <ProjectCard project={p} service={service} locale={locale} viewLabel={t.cta.view} />
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Faq items={service.faqs} title={sd.faqTitle} />

      {/* Other services */}
      <Section className="pt-0!">
        <div className="container-x">
          <p className="eyebrow text-subtle">{sd.otherServices}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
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
