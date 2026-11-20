import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Naxis — digital studio";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getDictionary(isLocale(locale) ? locale : "az");
  return renderOg({ eyebrow: "Naxis · Baku", title: `${t.home.hero.titleLine1} ${t.home.hero.titleLine2}` });
}

// Pre-render one image per locale at build time.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
