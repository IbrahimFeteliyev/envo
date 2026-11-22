import type { DemoMeta, PostMeta, ServiceMeta } from "./types";

/** Locale-independent content data. */

export const serviceMeta: ServiceMeta[] = [
  {
    id: "web",
    order: 1,
    icon: "layout",
    tone: "sky",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Headless CMS", "Vercel"],
  },
  {
    id: "mobile",
    order: 2,
    icon: "smartphone",
    tone: "peach",
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "Firebase", "GraphQL", "Node.js"],
  },
  {
    id: "ai",
    order: 3,
    icon: "brain",
    tone: "lilac",
    stack: ["OpenAI", "Anthropic Claude", "LangChain", "Python", "FastAPI", "pgvector", "Hugging Face", "AWS"],
  },
  {
    id: "crm",
    order: 4,
    icon: "workflow",
    tone: "mint",
    stack: ["NestJS", "React", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Power BI", "REST / GraphQL"],
  },
];

/** Sample websites (demos). Palettes belong to the fictional sample businesses. */
export const demoMeta: DemoMeta[] = [
  {
    id: "cafe",
    order: 1,
    icon: "cafe",
    scheme: "light",
    palette: { brand: "#b4532a", onBrand: "#ffffff", surface: "#fbf5ee", soft: "#f3e6d8", ink: "#2a160c" },
  },
  {
    id: "beauty",
    order: 2,
    icon: "beauty",
    scheme: "light",
    palette: { brand: "#a63d6c", onBrand: "#ffffff", surface: "#fdf6f8", soft: "#f6e3ea", ink: "#33101f" },
  },
  {
    id: "auto",
    order: 3,
    icon: "auto",
    scheme: "dark",
    palette: { brand: "#f2b705", onBrand: "#14130f", surface: "#111318", soft: "#1b1e25", ink: "#f4f4f1" },
  },
  {
    id: "dental",
    order: 4,
    icon: "dental",
    scheme: "light",
    palette: { brand: "#0b7f86", onBrand: "#ffffff", surface: "#f4fafa", soft: "#dff0f0", ink: "#06292c" },
  },
];

export const postMeta: PostMeta[] = [
  {
    id: "website-cost-2026",
    category: "web",
    date: "2026-11-04",
    featured: true,
    cover: { variant: "grid", from: "#FF4B2B", to: "#FFB199" },
  },
  {
    id: "azerbaijani-ai-chatbot",
    category: "ai",
    date: "2026-10-21",
    cover: { variant: "orbit", from: "#6D4AFF", to: "#C3B6FF" },
  },
  {
    id: "crm-vs-erp",
    category: "crm",
    date: "2026-10-02",
    cover: { variant: "blocks", from: "#109A63", to: "#9FE3C2" },
  },
  {
    id: "react-native-vs-flutter",
    category: "mobile",
    date: "2026-09-15",
    cover: { variant: "rings", from: "#E8622A", to: "#FFC9A8" },
  },
  {
    id: "core-web-vitals",
    category: "web",
    date: "2026-08-27",
    cover: { variant: "bars", from: "#3355E0", to: "#AFC2FF" },
  },
  {
    id: "digital-transformation-roadmap",
    category: "strategy",
    date: "2026-08-05",
    cover: { variant: "waves", from: "#0B0B10", to: "#6E6E7A" },
  },
];
