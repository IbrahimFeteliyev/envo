import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { DemoBar, DemoOutro } from "@/components/demo/demo-chrome";
import { demoComponents } from "@/components/demo/registry";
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
  return buildMetadata({
    locale,
    route: "demos",
    slugs: getSlugsFor("demos", demo.id),
    title: demo.name,
    description: demo.metaDescription,
    // The sample businesses are generic: keep them out of search results.
    noIndex: true,
  });
}

/**
 * A full Envo demo. Rendered without the Envo header/footer (see
 * `(demo)/layout.tsx`) so it looks like its own product, but always framed by
 * the Envo demo bar (sticky, 56px) with a "Demo" badge and the Envo outro.
 */
/**
 * The slug is URL data: reading it inside <Suspense> keeps the route's App Shell
 * shareable for instant navigations (every slug is still fully prerendered).
 */
export default function DemoPage({ params }: PageProps<"/[locale]/demos/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-svh bg-paper" />}>
      <DemoContentForSlug params={params} />
    </Suspense>
  );
}

async function DemoContentForSlug({ params }: Pick<PageProps<"/[locale]/demos/[slug]">, "params">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const demo = getDemo(locale, slug);
  if (!demo) notFound();

  const DemoContent = demoComponents[demo.id];
  const others = getDemos(locale).filter((d) => d.id !== demo.id);
  const requestHref = briefHref(locale, { service: demo.service, request: "demo", industry: demo.id });

  return (
    <>
      <DemoBar demo={demo} locale={locale} t={t} requestHref={requestHref} />
      <div className="isolate">
        <DemoContent locale={locale} requestHref={requestHref} labels={{ badge: t.demo.badge, request: t.demo.cta, disclaimer: t.demo.disclaimer }} />
      </div>
      <DemoOutro others={others} locale={locale} t={t} requestHref={requestHref} />
    </>
  );
}
