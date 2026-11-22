import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { alternatesFor, type RouteKey } from "@/i18n/routing";

interface PageSeo {
  locale: Locale;
  route: RouteKey;
  title: string;
  description: string;
  /** Localized slugs for detail pages so hreflang points to the right translation. */
  slugs?: Record<Locale, string>;
  /** Use the title as-is (skip the "%s | Envo" template). */
  absoluteTitle?: boolean;
  /** Keep the page out of search results (used for the fictional demo websites). */
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
}

/**
 * Unique metadata for every page: canonical URL, hreflang alternates
 * (incl. x-default), Open Graph and Twitter cards. OG images come from the
 * file-based `opengraph-image.tsx` next to each page.
 */
export function buildMetadata(seo: PageSeo): Metadata {
  const paths = alternatesFor(seo.route, seo.slugs);
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [localeMeta[l].htmlLang, paths[l]]),
  );
  languages["x-default"] = paths[defaultLocale];

  const canonical = paths[seo.locale];

  return {
    title: seo.absoluteTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    keywords: seo.keywords,
    ...(seo.noIndex ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical, languages },
    openGraph: {
      type: seo.type ?? "website",
      url: canonical,
      siteName: siteConfig.name,
      title: seo.title,
      description: seo.description,
      locale: localeMeta[seo.locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== seo.locale).map((l) => localeMeta[l].ogLocale),
      ...(seo.type === "article"
        ? { publishedTime: seo.publishedTime, modifiedTime: seo.modifiedTime, authors: seo.authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}
