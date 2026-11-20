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

export interface Stat {
  value: string;
  label: string;
}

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
  benefits: Stat[];
  process: Step[];
  deliverables: string[];
  pricing: { from: string; timeline: string };
  faqs: Faq[];
}

export type Service = ServiceMeta & ServiceText;

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectVisualKind = "web-shop" | "web-estate" | "dashboard" | "mobile-health" | "mobile-fitness" | "ai-chat";

export interface ProjectMeta {
  id: string;
  service: ServiceId;
  year: number;
  featured: boolean;
  order: number;
  stack: string[];
  visual: {
    kind: ProjectVisualKind;
    /** Brand color of the (fictional) client. */
    brand: string;
    /** Soft background behind the mockup. */
    surface: string;
    /** Darker ink used inside the mockup. */
    ink: string;
  };
}

export interface ProjectText {
  id: string;
  slug: string;
  client: string;
  title: string;
  industry: string;
  location: string;
  duration: string;
  excerpt: string;
  metaDescription: string;
  /** Headline result shown on cards, e.g. "+64% online sales". */
  highlight: string;
  challenge: string;
  solution: string;
  approach: string[];
  results: Stat[];
  testimonial?: { quote: string; author: string; role: string };
}

export type Project = ProjectMeta & ProjectText;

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
  author: string;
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

/* ───────────────────────── Team ───────────────────────── */

export interface TeamMeta {
  id: string;
  hue: number;
  linkedin?: string;
}

export interface TeamText {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export type TeamMember = TeamMeta & TeamText;

/* ───────────────────────── Locale bundle ───────────────────────── */

export interface LocaleContent {
  services: ServiceText[];
  projects: ProjectText[];
  posts: PostText[];
  team: TeamText[];
  postCategories: Record<PostCategory, string>;
}
