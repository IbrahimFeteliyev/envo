import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { DemoBooking } from "@/components/demo/demo-booking";
import { DemoBar, DemoOutro } from "@/components/demo/demo-chrome";
import { DemoFooter, DemoHero, DemoHighlights, DemoNav, DemoOffers, DemoRoot, DemoVisit } from "@/components/demo/demo-site";
import { getDemo, getDemos, getSlugsFor } from "@/content";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { briefHref } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const locale = await rootLocale();
  return getDemos(isLocale(locale) ? locale : "az").map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/demos/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const demo = getDemo(locale, slug);
  if (!demo) return {};
  const t = await getDictionary(locale);
  return buildMetadata({
    locale,
    route: "demos",
    slugs: getSlugsFor("demos", demo.id),
    title: `${demo.industry} — ${t.demo.badge}`,
    description: demo.metaDescription,
    // The sample businesses are fictional: keep them out of search results.
    noIndex: true,
  });
}

/**
 * A full Envo sample website for one industry. Rendered without the Envo
 * header/footer (see `(demo)/layout.tsx`) so it looks like its own site, but
 * always framed by the Envo demo bar, a "Demo" badge and a disclaimer.
 */
export default async function DemoPage({ params }: PageProps<"/[locale]/demos/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const demo = getDemo(locale, slug);
  if (!demo) notFound();

  const others = getDemos(locale).filter((d) => d.id !== demo.id);
  const requestHref = briefHref(locale, { service: "web", request: "demo", industry: demo.id });
  const b = demo.site.booking;

  return (
    <>
      <DemoBar demo={demo} locale={locale} t={t} />
      <DemoRoot demo={demo}>
        <DemoNav demo={demo} badge={t.demo.badge} />
        <DemoHero demo={demo} />
        <DemoHighlights demo={demo} />
        <DemoOffers demo={demo} />
        <DemoBooking
          title={b.title}
          text={b.text}
          groups={b.groups}
          submit={b.submit}
          notice={t.demo.bookingNotice}
          requestLabel={t.demo.cta}
          requestHref={requestHref}
        />
        <DemoVisit demo={demo} placeholders={t.demo.placeholders} />
        <DemoFooter demo={demo} badge={t.demo.badge} disclaimer={t.demo.disclaimer} />
      </DemoRoot>
      <DemoOutro demo={demo} others={others} locale={locale} t={t} />
    </>
  );
}
