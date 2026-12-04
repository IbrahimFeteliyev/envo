import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Compass, Eye, MessagesSquare, Sprout } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { PageHero } from "@/components/sections/page-hero";
import { AccentText } from "@/components/ui/accent-text";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getServices } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";
import { JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, cn, pad } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "about", title: t.meta.about.title, description: t.meta.about.description });
}

const approachIcons = [Compass, Eye, MessagesSquare, Sprout];

const toneChip: Record<string, string> = {
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  lilac: "bg-lilac text-lilac-ink",
  mint: "bg-mint text-mint-ink",
};

/**
 * About Envo — who we are, the four service directions and how we approach a
 * project. Built on services and approach only until Envo confirms company
 * facts (team, history, figures).
 */
export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const a = t.about;
  const services = getServices(locale);

  return (
    <>
      <PageHero
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        subtitle={a.hero.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.about, href: href(locale, "about") },
        ]}
      />

      {/* Who we are */}
      <Section className="pt-8! md:pt-12!">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{a.intro.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-h2 mt-5">
                <AccentText text={a.intro.title} />
              </h2>
            </Reveal>
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {a.intro.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "text-[1.35rem] leading-[1.55] tracking-[-0.015em] text-ink" : "text-lg leading-relaxed text-body"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Three directions */}
      <Section className="bg-mist">
        <div className="container-x">
          <SectionHeader eyebrow={a.directions.eyebrow} title={a.directions.title} subtitle={a.directions.subtitle} />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <StaggerItem key={s.id} className={cn("h-full", services.length % 2 === 1 && i === services.length - 1 && "md:col-span-2 lg:col-span-1")}>
                <Link
                  href={href(locale, "services", s.slug)}
                  className="group flex h-full flex-col rounded-[2rem] bg-white p-7 ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-lift md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className={cn("grid size-12 place-items-center rounded-2xl", toneChip[s.tone])}>
                      <Icon name={s.icon} className="size-6" />
                    </span>
                    <span className="font-mono text-sm text-subtle">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-7 text-[1.6rem] font-semibold leading-tight tracking-[-0.035em] text-ink">{s.title}</h3>
                  <p className="mt-3 text-muted">{s.excerpt}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-sm text-body">
                        <Check className="size-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 font-medium text-ink md:mt-auto md:pt-8">
                    {t.cta.learnMore}
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Approach */}
      <Section>
        <div className="container-x">
          <SectionHeader eyebrow={a.approach.eyebrow} title={a.approach.title} />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {a.approach.items.map((item, i) => {
              const ApproachIcon = approachIcons[i];
              return (
                <StaggerItem key={item.title} className="group rounded-[2rem] bg-white p-7 ring-1 ring-black/[0.06] transition-shadow duration-500 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-accent-strong">
                    <ApproachIcon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em]">{item.title}</h3>
                  <p className="mt-3 text-muted">{item.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-mist p-6 ring-1 ring-line sm:p-8 md:p-10 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <p className="text-2xl font-semibold tracking-[-0.03em]">{a.demo.title}</p>
              <p className="mt-2 max-w-xl text-muted">{a.demo.text}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:shrink-0 lg:flex-nowrap">
              <ButtonLink href={href(locale, "demos")} variant="secondary" arrow>
                {t.cta.viewDemos}
              </ButtonLink>
              <ButtonLink href={briefHref(locale, { service: "web", request: "demo" })} variant="accent" arrow>
                {t.cta.requestDemo}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBlock />

      <JsonLd
        data={{
          "@type": "AboutPage",
          name: t.meta.about.title,
          description: t.meta.about.description,
          url: absoluteUrl(href(locale, "about")),
          about: { "@id": `${siteConfig.url}/#organization` },
        }}
      />
    </>
  );
}
