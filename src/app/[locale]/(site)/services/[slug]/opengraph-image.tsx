import { getService, getServices } from "@/content";
import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — service`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "az";
  const t = await getDictionary(locale);
  const service = getService(locale, slug);
  return renderOg({ eyebrow: t.nav.services, title: service?.title ?? t.nav.services });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getServices(locale).map((item) => ({ locale, slug: item.slug })));
}
