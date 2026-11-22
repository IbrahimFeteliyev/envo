import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * Route keys map 1:1 to folder names under `src/app/[locale]`.
 * Public URLs use localized segments, the proxy rewrites them to the internal folders.
 */
export type SectionKey = "services" | "demos" | "blog" | "about" | "contact";
export type RouteKey = "home" | SectionKey;

export const sectionSegments: Record<SectionKey, Record<Locale, string>> = {
  services: { az: "xidmetler", en: "services", ru: "uslugi" },
  demos: { az: "demolar", en: "demos", ru: "demo" },
  blog: { az: "bloq", en: "blog", ru: "blog" },
  about: { az: "haqqimizda", en: "about", ru: "o-nas" },
  contact: { az: "elaqe", en: "contact", ru: "kontakty" },
};

export const sectionKeys = Object.keys(sectionSegments) as SectionKey[];

/**
 * Former portfolio segments. There is no confirmed client work to show yet, so
 * these URLs (and every case-study URL below them) redirect to the demo gallery
 * instead of returning 404s. See `src/proxy.ts`.
 */
export const legacyPortfolioSegments = ["layiheler", "projects", "proekty"] as const;

/**
 * Slugs of content that was removed on purpose (any locale). The proxy sends
 * them to the section index with a permanent redirect instead of a 404:
 *  - services: the former AI service (Envo works on web, mobile and CRM/ERP);
 *  - blog: the former AI chatbot article;
 *  - demos: the earlier generic industry demos, replaced by the current demos.
 */
export const retiredSlugs: Partial<Record<SectionKey, readonly string[]>> = {
  services: ["suni-intellekt-helleri", "ai-solutions", "resheniya-iskusstvennogo-intellekta"],
  blog: ["azerbaycan-dilinde-ai-chatbot", "ai-chatbot-in-azerbaijani", "ai-chat-bot-na-azerbaydzhanskom-yazyke"],
  demos: [
    "kafe-restoran",
    "gozellik-salonu",
    "avtoservis",
    "stomatologiya",
    "cafe-restaurant",
    "beauty-salon",
    "auto-service",
    "dental-clinic",
    "salon-krasoty",
  ],
};

/** Slugs of every content item per locale, keyed by section then by stable id. */
export type SlugMap = Partial<Record<SectionKey, Record<string, Record<Locale, string>>>>;

export function localePrefix(locale: Locale) {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/** Build a public, localized href. */
export function href(locale: Locale, route: RouteKey, slug?: string): string {
  const prefix = localePrefix(locale);
  if (route === "home") return prefix || "/";
  return `${prefix}/${sectionSegments[route][locale]}${slug ? `/${slug}` : ""}`;
}

/**
 * Link to the project brief form on the contact page. Query params pre-select
 * answers in the form, e.g. `{ service: "web", request: "demo", industry: "cafe" }`.
 */
export function briefHref(locale: Locale, params: Record<string, string | undefined> = {}): string {
  const entries = Object.entries(params).filter((entry): entry is [string, string] => Boolean(entry[1]));
  const qs = new URLSearchParams(entries).toString();
  return `${href(locale, "contact")}${qs ? `?${qs}` : ""}#brief`;
}

export function sectionFromSegment(segment: string, locale: Locale): SectionKey | undefined {
  return sectionKeys.find((key) => sectionSegments[key][locale] === segment);
}

export function sectionFromAnySegment(segment: string): SectionKey | undefined {
  return sectionKeys.find((key) =>
    locales.some((l) => sectionSegments[key][l] === segment) || key === segment,
  );
}

/**
 * Normalise any pathname to its public form. Pages are prerendered at their
 * internal path (`/az/services`) while the browser shows `/xidmetler`, so
 * client components must compare against this to avoid hydration mismatches.
 */
export function toPublicPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (!isLocale(parts[0])) return pathname || "/";
  const locale = parts[0] as Locale;
  const segment: string | undefined = parts[1];
  const rest = parts.slice(2);
  const section = segment ? sectionKeys.find((k) => k === segment) : undefined;
  const mapped = section ? sectionSegments[section][locale] : segment;
  const tail = [mapped, ...rest].filter(Boolean).join("/");
  const prefix = localePrefix(locale);
  return tail ? `${prefix}/${tail}` : prefix || "/";
}

export interface ParsedPath {
  locale: Locale;
  section?: SectionKey;
  slug?: string;
  /** Remaining segments after the section segment. */
  rest: string[];
}

/** Parse a public pathname (as shown in the browser) into its parts. */
export function parsePathname(pathname: string): ParsedPath {
  const parts = pathname.split("/").filter(Boolean);
  let locale: Locale = defaultLocale;
  if (isLocale(parts[0]) && parts[0] !== defaultLocale) {
    locale = parts[0];
    parts.shift();
  }
  const [segment, ...rest] = parts;
  if (!segment) return { locale, rest: [] };
  const section = sectionFromSegment(segment, locale);
  return { locale, section, slug: rest[0], rest };
}

/**
 * Translate a public pathname into the equivalent page in another locale.
 * Used by the language switcher and kept pure so it also works on the server.
 */
export function translatePathname(pathname: string, to: Locale, slugMap: SlugMap): string {
  const { locale: from, section, slug } = parsePathname(pathname);
  if (!section) return href(to, "home");
  if (!slug) return href(to, section);
  const items = slugMap[section] ?? {};
  const entry = Object.values(items).find((s) => s[from] === slug);
  return entry ? href(to, section, entry[to]) : href(to, section);
}

/** hreflang map for a page, used in metadata + sitemap. */
export function alternatesFor(
  route: RouteKey,
  slugs?: Record<Locale, string>,
): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((l) => [l, href(l, route, slugs?.[l])]),
  ) as Record<Locale, string>;
}
