import { getDemo, getDemos } from "@/content";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — demo`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "az";
  const t = await getDictionary(locale);
  const demo = getDemo(locale, slug);
  return renderOg({
    eyebrow: demo ? `${t.demo.badge} · ${demo.industry}` : t.nav.demos,
    title: demo ? demo.name : t.demosPage.title,
    accent: demo?.color,
    tone: demo?.tint,
  });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getDemos(locale).map((item) => ({ locale, slug: item.slug })));
}
