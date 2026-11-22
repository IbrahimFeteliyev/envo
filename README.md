# Envo — digital agency website

Marketing site for Envo, a digital agency that builds websites, mobile apps and CRM/ERP systems.
Frontend + one Server Action for lead delivery — Next.js 16 (App Router, Cache Components), Tailwind CSS 4, Framer Motion.

> **Only confirmed information.** Contacts, legal name, domain, address and socials live in `src/config/site.ts`
> and are `null` until Envo confirms them — components, metadata and JSON-LD hide anything that is `null`.
> The site shows no client logos, testimonials, ratings, company statistics, team, history or starting prices.
> Demos are Envo samples with generic names, always labelled "Demo" and never presented as client work.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck  # route types + TypeScript
```

Copy `.env.example` → `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Envo's confirmed production domain (canonical URLs, sitemap, Open Graph, JSON-LD). Falls back to `http://localhost:3000`. |
| `LEADS_WEBHOOK_URL` | Endpoint that receives project/demo requests as JSON (CRM webhook, form service…). Without it the form is shown but cannot be submitted. Set it in the build environment — the contact page is prerendered. |

## Structure

```
src/
  app/
    [locale]/                   # root layout per language (az | en | ru): html/body, fonts, JSON-LD
      (site)/                   # Envo pages with header + footer
        page.tsx                # home
        services/ [slug]/       # services + service detail
        demos/                  # demo website gallery
        blog/ [slug]/  about/  contact/
      (demo)/demos/[slug]/      # full-screen demos (Envo demo bar + outro, no site header/footer, noindex)
      not-found.tsx             # localized 404 (adds header/footer itself)
      opengraph-image.tsx       # build-time OG images (one per page type)
    global-not-found.tsx        # 404 for URLs that match no route
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.tsx
  proxy.ts                      # locale routing, localized slugs, 404s, legacy portfolio redirects
  i18n/                         # locale config, routing helpers, dictionaries
  content/                      # typed content: meta (shared) + az/en/ru text (services, demos, posts)
  components/
    sections/                   # hero, services showcase, demo gallery, how we work, FAQ, CTA…
    demo/                       # Envo demo bar/outro, registry + one folder per demo (own copy, styles, flows)
    visuals/                    # coded UI mockups (browser, phone, CRM), generative covers
    motion/ layout/ cards/ forms/ blog/ ui/ brand/
  lib/                          # seo.ts, jsonld.tsx, og.tsx, leads.ts (Server Action), utils.ts
  config/site.ts                # brand name + confirmed contacts
```

## Demos

Three working demos adapted from Envo prototypes. Every brand, person and contact detail is generic, flows are
simulated in the browser (nothing is sent anywhere) and the pages are `noindex` and excluded from the sitemap.

| Demo | Folder | az / en / ru URL |
| --- | --- | --- |
| Language school website (one page: courses, level check, trial lesson sign-up) | `src/components/demo/language-school` | `/demolar/dil-kursu` · `/en/demos/language-school` · `/ru/demo/yazykovaya-shkola` |
| Course management system (web app: roles, schedule, attendance, online exam, results) | `src/components/demo/course-platform` | `/demolar/kurs-idareetme-sistemi` · `/en/demos/course-management-system` · `/ru/demo/sistema-upravleniya-kursami` |
| Equipment rental website (one page: fleet, pick by height, order request) | `src/components/demo/lift-rental` | `/demolar/texnika-icaresi` · `/en/demos/equipment-rental` · `/ru/demo/arenda-spectehniki` |

- Listing copy (name, card text, slug, SEO): `src/content/{az,en,ru}/demos.ts` + `demoMeta` in `src/content/meta.ts`
  (colour, related service, preview height). The page component per demo is registered in `src/components/demo/registry.ts`
  and receives `DemoProps` (`src/components/demo/types.ts`).
- Each demo keeps its own copy (`content.ts`, az/en/ru), styles (CSS Module) and fonts, so it never changes the Envo tokens.
- Card previews are screenshots of the demo pages: `public/demos/previews/<id>-<locale>.jpg` (1280px wide,
  `previewHeight` tall). Re-capture them after changing a demo: `node scripts/capture-demo-previews.mjs` (see the script header).
- "Request a demo for my business" links open the contact brief with `?service=<web|crm>&request=demo&industry=<id>`.
- Earlier demo, AI service and AI article URLs are listed in `retiredSlugs` (`src/i18n/routing.ts`) and 308-redirect to the section index.

## Internationalization

- **Azerbaijani is primary** and has no URL prefix: `/xidmetler/veb-sayt-hazirlanmasi`, `/demolar/dil-kursu`.
  English and Russian are prefixed: `/en/demos/language-school`, `/ru/demo/yazykovaya-shkola`.
- Section names **and** content slugs are localized. `src/proxy.ts` rewrites public URLs to the internal
  `app/[locale]/…` folders, 308-redirects non-canonical URLs and returns a real 404 for unknown slugs.
- The former portfolio (`/layiheler`, `/en/projects`, `/ru/proekty` and every case-study URL) 307-redirects to the
  demo gallery until there is confirmed client work to publish.
- UI strings: `src/i18n/dictionaries/{az,en,ru}.ts`. `az.ts` defines the `Dictionary` type, so a missing key
  in another language is a TypeScript error. Words wrapped in `*asterisks*` render as the italic serif accent.

## Lead generation

- Hero "project planner" (service · timeline) deep-links to the contact form, which reads the query string
  and pre-selects the answers. Service pages and demo buttons do the same (`briefHref()` in `src/i18n/routing.ts`).
- `src/lib/leads.ts` → `submitLead()` is a Server Action that re-validates the brief and POSTs it as JSON to
  `LEADS_WEBHOOK_URL`. There is no fake success state: without the variable the form is disabled with a notice.

## SEO

- Unique title/description/canonical/hreflang/Open Graph/Twitter per page (`src/lib/seo.ts`).
- Build-time OG images per page with Geist (Azerbaijani + Cyrillic glyphs) — `src/lib/og.tsx`. The domain is printed
  only when `NEXT_PUBLIC_SITE_URL` is set.
- JSON-LD: Organization (only confirmed fields), WebSite, Service (no prices), BlogPosting (published by the
  organisation), FAQPage, BreadcrumbList, ItemList, AboutPage, ContactPage (`src/lib/jsonld.tsx`).

## Design system

Tokens are in `src/app/globals.css` (`@theme`): ink/paper neutrals, a single vermilion accent
(`accent` for decoration and large text, `accent-strong` for white-on-accent buttons — WCAG AA), four soft
service tones (sky, peach, lilac, mint), radii, shadows and easing curves. Demo websites use their own palette
through CSS variables (`--d-*`) so they never change the Envo tokens.
Type: Geist (UI + display), Geist Mono (labels), Cormorant Garamond italic (accent words).
