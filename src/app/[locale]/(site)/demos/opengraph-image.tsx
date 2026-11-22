import { siteConfig } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — demo websites`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getDictionary(isLocale(locale) ? locale : "az");
  return renderOg({ eyebrow: t.nav.demos, title: t.demosPage.title });
}

// Pre-render one image per locale at build time.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
