import type { PostMeta, ProjectMeta, ServiceMeta, TeamMeta } from "./types";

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

export const projectMeta: ProjectMeta[] = [
  {
    id: "kehreba",
    service: "web",
    year: 2026,
    featured: true,
    order: 1,
    stack: ["Next.js", "TypeScript", "Medusa", "PostgreSQL", "Algolia", "Vercel"],
    visual: { kind: "web-shop", brand: "#E8890C", surface: "#FBF1E1", ink: "#3A2306" },
  },
  {
    id: "bulud-bank",
    service: "ai",
    year: 2026,
    featured: true,
    order: 2,
    stack: ["Python", "FastAPI", "Anthropic Claude", "pgvector", "React", "Kubernetes"],
    visual: { kind: "ai-chat", brand: "#5B4BFF", surface: "#ECEBFF", ink: "#17124D" },
  },
  {
    id: "xezer-logistics",
    service: "crm",
    year: 2025,
    featured: true,
    order: 3,
    stack: ["NestJS", "React", "PostgreSQL", "Redis", "Mapbox", "Docker"],
    visual: { kind: "dashboard", brand: "#0E8F7E", surface: "#E3F4F0", ink: "#06302A" },
  },
  {
    id: "mercan-clinics",
    service: "mobile",
    year: 2025,
    featured: true,
    order: 4,
    stack: ["React Native", "Expo", "Node.js", "GraphQL", "Firebase", "Twilio"],
    visual: { kind: "mobile-health", brand: "#F0516B", surface: "#FDECEF", ink: "#4A0F1B" },
  },
  {
    id: "sahil-residence",
    service: "web",
    year: 2025,
    featured: false,
    order: 5,
    stack: ["Next.js", "Three.js", "Sanity", "Mapbox", "HubSpot", "Vercel"],
    visual: { kind: "web-estate", brand: "#2F6F4F", surface: "#EAF1EA", ink: "#132B1F" },
  },
  {
    id: "terlan-fit",
    service: "mobile",
    year: 2024,
    featured: false,
    order: 6,
    stack: ["Flutter", "Dart", "Python", "TensorFlow Lite", "Firebase", "RevenueCat"],
    visual: { kind: "mobile-fitness", brand: "#C6F432", surface: "#EEF7DA", ink: "#0F1404" },
  },
];

export const postMeta: PostMeta[] = [
  {
    id: "website-cost-2026",
    category: "web",
    author: "rauf",
    date: "2026-11-04",
    featured: true,
    cover: { variant: "grid", from: "#FF4B2B", to: "#FFB199" },
  },
  {
    id: "azerbaijani-ai-chatbot",
    category: "ai",
    author: "elvin",
    date: "2026-10-21",
    cover: { variant: "orbit", from: "#6D4AFF", to: "#C3B6FF" },
  },
  {
    id: "crm-vs-erp",
    category: "crm",
    author: "nigar",
    date: "2026-10-02",
    cover: { variant: "blocks", from: "#109A63", to: "#9FE3C2" },
  },
  {
    id: "react-native-vs-flutter",
    category: "mobile",
    author: "aysel",
    date: "2026-09-15",
    cover: { variant: "rings", from: "#E8622A", to: "#FFC9A8" },
  },
  {
    id: "core-web-vitals",
    category: "web",
    author: "tural",
    date: "2026-08-27",
    cover: { variant: "bars", from: "#3355E0", to: "#AFC2FF" },
  },
  {
    id: "digital-transformation-roadmap",
    category: "strategy",
    author: "leyla",
    date: "2026-08-05",
    cover: { variant: "waves", from: "#0B0B10", to: "#6E6E7A" },
  },
];

export const teamMeta: TeamMeta[] = [
  { id: "rauf", hue: 12, linkedin: "https://www.linkedin.com/" },
  { id: "leyla", hue: 330, linkedin: "https://www.linkedin.com/" },
  { id: "tural", hue: 220, linkedin: "https://www.linkedin.com/" },
  { id: "nigar", hue: 160, linkedin: "https://www.linkedin.com/" },
  { id: "elvin", hue: 260, linkedin: "https://www.linkedin.com/" },
  { id: "aysel", hue: 30, linkedin: "https://www.linkedin.com/" },
];

/** Fictional client wordmarks shown in the trust marquee. */
export const clientLogos = [
  { name: "Kəhrəba", mark: "circle" },
  { name: "Bulud Bank", mark: "cloud" },
  { name: "Xəzər Logistics", mark: "wave" },
  { name: "Mərcan Clinics", mark: "plus" },
  { name: "Sahil Residence", mark: "arch" },
  { name: "Tərlan Fit", mark: "bolt" },
  { name: "Odlar Energy", mark: "flame" },
  { name: "Aurelia Hotels", mark: "star" },
  { name: "Lumio Foods", mark: "leaf" },
  { name: "Vektor Pharma", mark: "triangle" },
] as const;
