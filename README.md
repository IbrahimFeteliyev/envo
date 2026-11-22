# Envo — digital agency website

Marketing site for Envo, a digital agency that builds websites, mobile apps, AI solutions and CRM/ERP systems.
Frontend + one Server Action for lead delivery — Next.js 16 (App Router, Cache Components), Tailwind CSS 4, Framer Motion.

> **Only confirmed information.** Contacts, legal name, domain, address and socials live in `src/config/site.ts`
> and are `null` until Envo confirms them — components, metadata and JSON-LD hide anything that is `null`.
> The site shows no client logos, testimonials, ratings, company statistics, team, history or starting prices.
> Demo websites are original Envo samples, always labelled "Demo" and never presented as client work.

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
      (demo)/demos/[slug]/      # full-screen sample websites (Envo demo bar, no site header/footer, noindex)
      not-found.tsx             # localized 404 (adds header/footer itself)
      opengraph-image.tsx       # build-time OG images (one per page type)
    global-not-found.tsx        # 404 for URLs that match no route
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.tsx
  proxy.ts                      # locale routing, localized slugs, 404s, legacy portfolio redirects
  i18n/                         # locale config, routing helpers, dictionaries
  content/                      # typed content: meta (shared) + az/en/ru text (services, demos, posts)
  components/
    sections/                   # hero, services showcase, demo gallery, how we work, FAQ, CTA…
    demo/                       # sample website blocks, demo bar, booking widget, scaled live preview
    visuals/                    # coded mockups, 3D CSS shapes, generative covers
    motion/ layout/ cards/ forms/ blog/ ui/ brand/
  lib/                          # seo.ts, jsonld.tsx, og.tsx, leads.ts (Server Action), utils.ts
  config/site.ts                # brand name + confirmed contacts
```

## Demo websites

- Content: `src/content/{az,en,ru}/demos.ts` (copy) + `demoMeta` in `src/content/meta.ts` (palette, icon, light/dark).
  Industries: cafe & restaurant, beauty salon, auto service, dental clinic.
- One set of components (`components/demo/demo-site.tsx`) renders both the full demo page and the card preview.
  Layout uses container queries, so the card shows a scaled 1280px desktop canvas that "scrolls" on hover.
- Demo pages are `noindex` and excluded from the sitemap (fictional sample businesses). Contact details inside a demo
  are explicit placeholders; the booking widget never sends anything and explains that it is a demo.
- "Request a demo for my business" links open the contact brief with `?service=web&request=demo&industry=<id>`, which
  pre-selects the request type and industry.

## Internationalization

- **Azerbaijani is primary** and has no URL prefix: `/xidmetler/veb-sayt-hazirlanmasi`, `/demolar/kafe-restoran`.
  English and Russian are prefixed: `/en/demos/cafe-restaurant`, `/ru/demo/kafe-restoran`.
- Section names **and** content slugs are localized. `src/proxy.ts` rewrites public URLs to the internal
  `app/[locale]/…` folders, 308-redirects non-canonical URLs and returns a real 404 for unknown slugs.
- The former portfolio (`/layiheler`, `/en/projects`, `/ru/proekty` and every case-study URL) 307-redirects to the
  demo gallery until there is confirmed client work to publish.
- UI strings: `src/i18n/dictionaries/{az,en,ru}.ts`. `az.ts` defines the `Dictionary` type, so a missing key
  in another language is a TypeScript error. Words wrapped in `*asterisks*` render as the italic serif accent.

## Lead generation

- Hero "project planner" (service · budget · timeline) deep-links to the contact form, which reads the query string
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
