import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * Route keys map 1:1 to folder names under `src/app/[locale]`.
 * Public URLs use localized segments, the proxy rewrites them to the internal folders.
 */
export type SectionKey = "services" | "projects" | "blog" | "about" | "contact";
export type RouteKey = "home" | SectionKey;

export const sectionSegments: Record<SectionKey, Record<Locale, string>> = {
  services: { az: "xidmetler", en: "services", ru: "uslugi" },
  projects: { az: "layiheler", en: "projects", ru: "proekty" },
  blog: { az: "bloq", en: "blog", ru: "blog" },
  about: { az: "haqqimizda", en: "about", ru: "o-nas" },
  contact: { az: "elaqe", en: "contact", ru: "kontakty" },
};

export const sectionKeys = Object.keys(sectionSegments) as SectionKey[];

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
