import type { Metadata } from "next";
import { Info } from "lucide-react";
import { DemoGrid, DemoRequestBand } from "@/components/sections/demo-gallery";
import { HowWeWork } from "@/components/sections/how-we-work";
import { PageHero } from "@/components/sections/page-hero";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/demos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "demos", title: t.meta.demos.title, description: t.meta.demos.description });
}

/**
 * Demo gallery. Also the target of the former portfolio URLs (see proxy) until
 * Envo has confirmed client work to publish.
 */
export default async function DemosPage() {
  const { locale, t } = await getI18n();
  const dp = t.demosPage;

  return (
    <>
      <PageHero
        eyebrow={dp.eyebrow}
        title={dp.title}
        subtitle={dp.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.demos, href: href(locale, "demos") },
        ]}
      >
        <p className="flex max-w-3xl items-start gap-3 rounded-2xl bg-mist px-5 py-4 text-sm text-body ring-1 ring-line">
          <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          {dp.note}
        </p>
      </PageHero>

      <section className="pb-20 md:pb-28" aria-label={t.nav.demos}>
        <div className="container-x">
          <DemoGrid locale={locale} t={t} headingLevel="h2" />
          <DemoRequestBand locale={locale} title={dp.ctaTitle} text={dp.ctaText} label={t.cta.requestDemo} />
        </div>
      </section>

      <HowWeWork />
      <div className="h-16 md:h-24" aria-hidden="true" />
    </>
  );
}
