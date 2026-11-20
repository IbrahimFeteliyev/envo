# Naxis — digital studio website

Marketing site for a Baku-based IT agency: websites, mobile apps, AI solutions and CRM/ERP systems.
Frontend only — Next.js 16 (App Router, Cache Components), Tailwind CSS 4, Framer Motion.

> **Brand placeholders.** "Naxis", the logo, contacts, clients, team, projects and blog posts are realistic
> placeholders. Change the brand in `src/config/site.ts`; content lives in `src/content/`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck  # route types + TypeScript
```

Copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the production domain
(used for canonical URLs, sitemap, Open Graph and JSON-LD).

## Structure

```
src/
  app/
    [locale]/                 # root layout per language (az | en | ru)
      page.tsx                # home
      services/ [slug]/       # services + service detail
      projects/ [slug]/       # portfolio + case study
      blog/ [slug]/           # blog + article
      about/  contact/
      opengraph-image.tsx     # build-time OG images (one per page type)
      not-found.tsx           # localized 404 (inside the layout)
    global-not-found.tsx      # 404 for URLs that match no route
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.tsx
  proxy.ts                    # locale routing, localized slugs, 404s (Next 16 "middleware")
  i18n/                       # locale config, routing helpers, dictionaries
  content/                    # typed content: meta (shared) + az/en/ru text
  components/
    sections/                 # page sections (hero, services showcase, process, FAQ, CTA…)
    visuals/                  # coded mockups, 3D CSS shapes, generative covers, logo pattern
    motion/                   # reveal, stack cards, parallax, tilt, smooth scroll (client)
    layout/                   # header, mega menu, mobile menu, footer
    cards/ forms/ blog/ ui/ brand/
  lib/                        # seo.ts (metadata), jsonld.tsx, og.tsx, leads.ts, utils.ts
  config/site.ts              # brand name, URL, contacts, socials
```

## Internationalization

- **Azerbaijani is primary** and has no URL prefix: `/xidmetler/veb-sayt-hazirlanmasi`.
  English and Russian are prefixed: `/en/services/website-development`, `/ru/uslugi/razrabotka-saytov`.
- Section names **and** content slugs are localized. `src/proxy.ts` rewrites public URLs to the internal
  `app/[locale]/…` folders, 308-redirects non-canonical URLs (`/az/...`, `/services` in az, a slug from
  another language) and returns a real 404 for unknown slugs.
- Every page emits `hreflang` alternates (incl. `x-default`), and the language switcher keeps the visitor on
  the equivalent page.
- UI strings: `src/i18n/dictionaries/{az,en,ru}.ts`. `az.ts` defines the `Dictionary` type, so a missing key
  in another language is a TypeScript error. Words wrapped in `*asterisks*` render as the italic serif accent.
- Content: `src/content/{az,en,ru}/` (text) + `src/content/meta.ts` (ids, colors, dates, tech stack).
  A missing translation falls back to Azerbaijani instead of breaking the page.
- Server code reads the locale with `next/root-params` (`getI18n()` in `src/i18n/get-dictionary.ts`).

**Add a language:** extend `locales` + `localeMeta` in `src/i18n/config.ts`, add segments in
`src/i18n/routing.ts`, a dictionary, and a `src/content/<locale>/` folder — then register it in
`src/content/index.ts` and `src/i18n/get-dictionary.ts`.

## Content & CMS

All content goes through `src/content/index.ts` (`getServices`, `getProject`, `getPosts`, …). To move to a
headless CMS (Sanity, Strapi, Payload…) replace those functions — components don't change. Blog bodies are
structured blocks (`p`, `h2`, `ul`, `quote`, `callout`…) rendered as semantic HTML with an auto TOC.

Project and service artwork is **coded** (`components/visuals/`): device mockups in each client's brand
colours, rendered as HTML/CSS — zero image weight, always sharp. When real screenshots exist, render them
with `next/image` in `ProjectVisual` (AVIF/WebP is already configured in `next.config.ts`).

## Lead generation

- Hero "project planner" (Airbnb-style bar: service · budget · timeline) deep-links to the contact form,
  which reads the query string and pre-selects the answers.
- Contact form: client-side validation, accessible errors, success state.
- **Backend hook:** `src/lib/leads.ts` → `submitLead()` / `subscribeNewsletter()`. Replace the bodies with a
  Server Action, API route, CRM webhook (HubSpot, Bitrix24, amoCRM…) or email service.

## SEO

- Unique title/description/canonical/hreflang/Open Graph/Twitter per page (`src/lib/seo.ts`).
- Build-time OG images per page with Geist (Azerbaijani + Cyrillic glyphs) — `src/lib/og.tsx`.
- JSON-LD: Organization, WebSite, ProfessionalService, Service (+ offers), BlogPosting, CreativeWork,
  FAQPage, BreadcrumbList, ItemList, AboutPage, ContactPage (`src/lib/jsonld.tsx`).
- `sitemap.xml` with per-URL language alternates, `robots.txt`, web manifest, SVG + Apple icons.
- Every page is statically prerendered; semantic landmarks, one `h1` per page, breadcrumbs.

## Design system

Tokens are in `src/app/globals.css` (`@theme`): ink/paper neutrals, a single vermilion accent
(`accent` for decoration and large text, `accent-strong` for white-on-accent buttons — WCAG AA), four soft
service tones (sky, peach, lilac, mint), radii, shadows and easing curves.
Type: Geist (UI + display), Geist Mono (labels), Cormorant Garamond italic (accent words) — all verified to
include Azerbaijani `ə Ə ı İ ğ` and Cyrillic.

## Performance notes

- Hero headline and entrance animations are pure CSS, so they paint before hydration.
- Framer Motion features are code-split (`LazyMotion`), reduced-motion is respected everywhere, Lenis smooth
  scroll is disabled for reduced motion and on touch.
- Below-the-fold sections use `content-visibility: auto`; Tailwind CSS is inlined (`experimental.inlineCss`).
- 3D visuals are CSS (no WebGL), decorative effects avoid filters/blend modes that are costly to rasterize.
