import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "./i18n/config";
import { legacyPortfolioSegments, retiredSlugs, sectionFromAnySegment, sectionSegments, type SectionKey } from "./i18n/routing";
import { getSlugMap } from "./content";

/** slug (any locale) → all localized slugs of that item, per section. */
const slugIndex: Partial<Record<SectionKey, Map<string, Record<Locale, string>>>> = Object.fromEntries(
  Object.entries(getSlugMap()).map(([section, items]) => {
    const index = new Map<string, Record<Locale, string>>();
    for (const slugs of Object.values(items)) for (const slug of Object.values(slugs)) index.set(slug, slugs);
    return [section, index];
  }),
);

/**
 * Locale-aware routing:
 *  - `/xidmetler/...`      → rewrite to `/az/services/...` (default locale, no prefix)
 *  - `/en/services/...`    → served as-is
 *  - `/ru/uslugi/...`      → rewrite to `/ru/services/...`
 *  - `/az/...`, `/services` (in az), `/ru/services` → 308 to the canonical localized URL
 *  - `/layiheler/...`, `/en/projects/...` (former portfolio) → 307 to the demo gallery
 *  - removed content (`retiredSlugs`, e.g. the former AI service) → 308 to the section index
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const parts = pathname.split("/").filter(Boolean);

  let locale: Locale = defaultLocale;
  let explicitPrefix = false;
  if (isLocale(parts[0])) {
    locale = parts[0];
    explicitPrefix = true;
    parts.shift();
  }

  const [segment, ...rest] = parts;

  // The portfolio is hidden until there is confirmed client work: old portfolio
  // and case-study URLs go to the demo gallery (temporary, so it can return).
  if (segment && (legacyPortfolioSegments as readonly string[]).includes(segment)) {
    const url = request.nextUrl.clone();
    const prefix = locale === defaultLocale ? "" : `/${locale}`;
    url.pathname = `${prefix}/${sectionSegments.demos[locale]}`;
    url.search = "";
    return NextResponse.redirect(url, 307);
  }

  let section: SectionKey | undefined;
  let canonicalSegment = segment;

  if (segment) {
    section = sectionFromAnySegment(segment);
    if (section) canonicalSegment = sectionSegments[section][locale];
  }

  // Redirect non-canonical URLs (default-locale prefix or wrong-language segment).
  const needsRedirect =
    (explicitPrefix && locale === defaultLocale) || (section && canonicalSegment !== segment);

  if (needsRedirect) {
    const url = request.nextUrl.clone();
    const prefix = locale === defaultLocale ? "" : `/${locale}`;
    const tail = [canonicalSegment, ...rest].filter(Boolean).join("/");
    url.pathname = `${prefix}/${tail}`.replace(/\/$/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  // Detail pages: unknown slugs become real 404s, slugs from another language
  // redirect to the correct translation.
  if (section && rest.length > 0 && section in slugIndex) {
    const entry = slugIndex[section]!.get(rest[0]);
    const url = request.nextUrl.clone();
    if (!entry && retiredSlugs[section]?.includes(rest[0])) {
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      url.pathname = `${prefix}/${canonicalSegment}`;
      url.search = "";
      return NextResponse.redirect(url, 308);
    }
    if (!entry || rest.length > 1) {
      url.pathname = `/${locale}/__not-found`;
      return NextResponse.rewrite(url);
    }
    if (entry[locale] !== rest[0]) {
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      url.pathname = `${prefix}/${canonicalSegment}/${entry[locale]}`;
      return NextResponse.redirect(url, 308);
    }
  }

  // Rewrite to the internal folder structure: /[locale]/[section]/...
  const internal = ["", locale, section ?? segment, ...rest].filter((p, i) => i === 0 || p).join("/");
  if (internal === pathname.replace(/\/$/, "")) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = internal || `/${locale}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Skip Next internals, API, files with an extension and generated metadata routes.
    "/((?!_next|api|.*\\..*|.*opengraph-image|.*twitter-image|icon|apple-icon|manifest|sitemap|robots).*)",
  ],
};
