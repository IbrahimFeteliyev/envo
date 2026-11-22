/**
 * Content model.
 *  - `*Meta` types hold locale-independent data (ids, colors, dates, tech stack).
 *  - `*Text` types hold translatable copy and live in `src/content/{locale}/`.
 * The loader in `src/content/index.ts` merges both. When a CMS is introduced,
 * only the loader needs to change.
 */

export type ServiceId = "web" | "mobile" | "ai" | "crm";

export type IconName =
  | "layout"
  | "cart"
  | "rocket"
  | "layers"
  | "gauge"
  | "edit"
  | "smartphone"
  | "zap"
  | "palette"
  | "server"
  | "bell"
  | "store"
  | "bot"
  | "scan"
  | "search"
  | "chart"
  | "workflow"
  | "eye"
  | "users"
  | "boxes"
  | "plug"
  | "pie"
  | "shield"
  | "cloud"
  | "brain"
  | "languages"
  | "target"
  | "handshake"
  | "compass"
  | "timer"
  | "trending"
  | "award"
  | "lock"
  | "refresh"
  | "code"
  | "database"
  | "headset"
  | "network"
  | "sparkles"
  | "lightbulb";

export interface Step {
  title: string;
  text: string;
  duration?: string;
}

export interface Faq {
  q: string;
  a: string;
}

/* ───────────────────────── Services ───────────────────────── */

export interface ServiceMeta {
  id: ServiceId;
  order: number;
  icon: IconName;
  /** Tailwind color token names defined in globals.css (`sky`, `peach`, `lilac`, `mint`). */
  tone: "sky" | "peach" | "lilac" | "mint";
  stack: string[];
}

export interface ServiceText {
  id: ServiceId;
  slug: string;
  title: string;
  shortTitle: string;
  /** One-liner for menus. */
  navText: string;
  tagline: string;
  excerpt: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  highlights: string[];
  features: { icon: IconName; title: string; text: string }[];
  process: Step[];
  deliverables: string[];
  faqs: Faq[];
}

export type Service = ServiceMeta & ServiceText;

/* ───────────────────────── Demo websites ───────────────────────── */

/**
 * Original sample websites made by Envo for common industries. They are
 * always labelled as demos and are never presented as client work.
 */
export type DemoId = "cafe" | "beauty" | "auto" | "dental";

export type DemoIcon = "cafe" | "beauty" | "auto" | "dental";

export interface DemoMeta {
  id: DemoId;
  order: number;
  icon: DemoIcon;
  /** `dark` renders the sample site on a dark background. */
  scheme: "light" | "dark";
  palette: {
    /** Primary brand colour of the sample business. */
    brand: string;
    /** Text colour used on top of `brand`. */
    onBrand: string;
    /** Page background. */
    surface: string;
    /** Secondary background for cards and bands. */
    soft: string;
    /** Main text colour. */
    ink: string;
  };
}

export interface DemoText {
  id: DemoId;
  slug: string;
  /** Industry name shown on cards, e.g. "Kafe və restoran". */
  industry: string;
  /** Name of the fictional sample business. */
  brand: string;
  /** Short card copy: what such a site can show. */
  cardText: string;
  /** Feature chips on the card. */
  features: string[];
  metaDescription: string;
  site: {
    nav: { offer: string; booking: string; visit: string };
    eyebrow: string;
    /** Hero headline; *asterisks* mark the accent words. */
    title: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    /** Small floating labels in the hero artwork. */
    artChips: [string, string];
    highlights: { title: string; text: string }[];
    offerTitle: string;
    offerText: string;
    offers: { name: string; text: string; tag?: string }[];
    booking: {
      title: string;
      text: string;
      groups: { label: string; options: string[] }[];
      submit: string;
    };
    visitTitle: string;
    visitText: string;
  };
}

export type Demo = DemoMeta & DemoText;

/* ───────────────────────── Blog ───────────────────────── */

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string };

export type PostCategory = "web" | "mobile" | "ai" | "crm" | "strategy";

export interface PostMeta {
  id: string;
  category: PostCategory;
  date: string;
  updated?: string;
  featured?: boolean;
  cover: { variant: "orbit" | "grid" | "waves" | "blocks" | "rings" | "bars"; from: string; to: string };
}

export interface PostText {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  tags: string[];
  body: PostBlock[];
}

export type Post = PostMeta & PostText & { readingMinutes: number; categoryLabel: string };

/* ───────────────────────── Locale bundle ───────────────────────── */

export interface LocaleContent {
  services: ServiceText[];
  demos: DemoText[];
  posts: PostText[];
  postCategories: Record<PostCategory, string>;
}
