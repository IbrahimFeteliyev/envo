import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { ServiceVisual } from "@/components/visuals/project-visual";
import { getServices } from "@/content";
import { serviceMeta } from "@/content/meta";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { itemListSchema, JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { cn, pad } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "services", title: t.meta.services.title, description: t.meta.services.description });
}

const toneChip: Record<string, string> = {
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  lilac: "bg-lilac text-lilac-ink",
  mint: "bg-mint text-mint-ink",
};

export default async function ServicesPage() {
  const { locale, t } = await getI18n();
  const services = getServices(locale);
  const sp = t.servicesPage;
  const allStack = Array.from(new Set(serviceMeta.flatMap((s) => s.stack)));

  return (
    <>
      <PageHero
        eyebrow={sp.eyebrow}
        title={sp.title}
        subtitle={sp.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
        ]}
      />

      {/* Bento of services */}
      <section className="pb-20 md:pb-28" aria-label={t.nav.services}>
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 2) * 0.06}>
                <Link
                  href={href(locale, "services", s.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/[0.06] transition-shadow duration-500 hover:shadow-lift"
                >
                  <ServiceVisual id={s.id} tone={s.tone} className="aspect-[16/10] w-full" />
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <div className="flex items-center justify-between">
                      <span className={cn("grid size-11 place-items-center rounded-xl", toneChip[s.tone])}>
                        <Icon name={s.icon} className="size-5" />
                      </span>
                      <span className="font-mono text-sm text-subtle">{pad(i + 1)}</span>
                    </div>
                    <h2 className="mt-6 text-[1.9rem] font-semibold leading-tight tracking-[-0.04em] text-ink md:text-[2.25rem]">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-muted">{s.excerpt}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-sm text-body">
                          <Check className="size-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex items-center justify-between border-t border-line pt-6 md:mt-auto">
                      <p className="text-sm text-muted">
                        {t.common.startingFrom}{" "}
                        <span className="font-semibold text-ink">
                          {s.pricing.from}
                          {t.common.from}
                        </span>{" "}
                        · {s.pricing.timeline}
                      </p>
                      <span className="grid size-11 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <Section className="bg-mist">
        <div className="container-x">
          <SectionHeader eyebrow={sp.modelsEyebrow} title={sp.modelsTitle} align="center" />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {sp.models.map((model, i) => (
              <StaggerItem
                key={model.title}
                className={cn(
                  "relative flex flex-col rounded-[2rem] p-8",
                  i === 0 ? "bg-ink text-white shadow-lift" : "bg-white ring-1 ring-black/[0.05]",
                )}
              >
                <span
                  className={cn(
                    "w-fit rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
                    i === 0 ? "bg-accent text-white" : "bg-mist text-muted ring-1 ring-line",
                  )}
                >
                  {model.tag}
                </span>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{model.title}</h3>
                <p className={cn("mt-3", i === 0 ? "text-white/65" : "text-muted")}>{model.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Process />

      {/* Tech stack */}
      <Section>
        <div className="container-x">
          <SectionHeader eyebrow={sp.stackEyebrow} title={sp.stackTitle} align="center" />
          <Stagger className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-2.5" stagger={0.025}>
            {allStack.map((tech) => (
              <StaggerItem
                key={tech}
                as="span"
                className="rounded-full bg-white px-4 py-2 font-mono text-sm text-body ring-1 ring-line transition hover:-translate-y-0.5 hover:text-ink hover:ring-ink/30"
              >
                {tech}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Faq />
      <CtaBlock />

      <JsonLd
        data={itemListSchema(
          t.nav.services,
          services.map((s) => ({ name: s.title, href: href(locale, "services", s.slug) })),
        )}
      />
    </>
  );
}
