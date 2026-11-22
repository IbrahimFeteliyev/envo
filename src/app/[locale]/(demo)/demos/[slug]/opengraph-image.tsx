import { getDemo, getDemos } from "@/content";
import { plain } from "@/components/ui/accent-text";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — demo website`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "az";
  const t = await getDictionary(locale);
  const demo = getDemo(locale, slug);
  return renderOg({
    eyebrow: demo ? `${t.demo.badge} · ${demo.industry}` : t.nav.demos,
    title: demo ? plain(demo.site.title) : t.demosPage.title,
    accent: demo?.palette.brand,
    tone: demo?.palette.soft,
  });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getDemos(locale).map((item) => ({ locale, slug: item.slug })));
}
