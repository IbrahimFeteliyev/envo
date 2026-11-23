/**
 * Content model.
 *  - `*Meta` types hold locale-independent data (ids, colors, dates, tech stack).
 *  - `*Text` types hold translatable copy and live in `src/content/{locale}/`.
 * The loader in `src/content/index.ts` merges both. When a CMS is introduced,
 * only the loader needs to change.
 */

export type ServiceId = "web" | "mobile" | "crm";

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

/* ───────────────────────── Demos ───────────────────────── */

/**
 * Envo demos: sample projects adapted from Envo-built prototypes. Every brand,
 * person and contact detail is generic, every demo is labelled "Demo" and none
 * of them is presented as client work. Interactive flows inside a demo are
 * simulated in the browser and never send data anywhere.
 */
export type DemoId = "language-school" | "course-platform" | "lift-rental";

export interface DemoMeta {
  id: DemoId;
  order: number;
  /** Envo service the demo illustrates; pre-selected in the demo request brief. */
  service: ServiceId;
  /** "site" = marketing website, "app" = web application (dashboard). */
  kind: "site" | "app";
  /** Main colour of the sample design (card icon, OG image). */
  color: string;
  /** Light tint used behind the colour (OG image). */
  tint: string;
  /** Height in CSS px of the 1280px-wide card preview screenshots in `public/demos/previews`. */
  previewHeight: number;
}

export interface DemoText {
  id: DemoId;
  slug: string;
  /** Generic demo name, e.g. "Dil kursu demosu". */
  name: string;
  /** Business field — option in the demo request brief and OG eyebrow, e.g. "Dil kursu". */
  industry: string;
  /** Short card copy: what the demo shows. */
  cardText: string;
  /** Feature chips on the card. */
  features: string[];
  metaDescription: string;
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

export type PostCategory = "web" | "mobile" | "crm" | "strategy";

export interface PostMeta {
  id: string;
  category: PostCategory;
  date: string;
  updated?: string;
  featured?: boolean;
  /** Cover: a photo (`image`, path under /public) with the generative SVG as fallback. */
  cover: { variant: "orbit" | "grid" | "waves" | "blocks" | "rings" | "bars"; from: string; to: string; image?: string };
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
