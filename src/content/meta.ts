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
    id: "crm",
    order: 3,
    icon: "workflow",
    tone: "mint",
    stack: ["NestJS", "React", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Power BI", "REST / GraphQL"],
  },
];

/** Envo demos (see `src/components/demo/<id>`). Colours belong to the sample designs. */
export const demoMeta: DemoMeta[] = [
  {
    id: "language-school",
    order: 1,
    service: "web",
    kind: "site",
    color: "#14163a",
    tint: "#ece9ff",
    previewHeight: 2400,
  },
  {
    id: "course-platform",
    order: 2,
    service: "crm",
    kind: "app",
    color: "#246c55",
    tint: "#e4efe9",
    previewHeight: 800,
  },
  {
    id: "lift-rental",
    order: 3,
    service: "web",
    kind: "site",
    color: "#121214",
    tint: "#f6e9c6",
    previewHeight: 2400,
  },
];

export const postMeta: PostMeta[] = [
  {
    id: "website-cost-2026",
    category: "web",
    date: "2026-11-04",
    featured: true,
    cover: { variant: "grid", from: "#FF4B2B", to: "#FFB199", image: "/blog/website-cost-2026.jpg" },
  },
  {
    id: "crm-vs-erp",
    category: "crm",
    date: "2026-10-02",
    cover: { variant: "blocks", from: "#109A63", to: "#9FE3C2", image: "/blog/crm-vs-erp.jpg" },
  },
  {
    id: "react-native-vs-flutter",
    category: "mobile",
    date: "2026-09-15",
    cover: { variant: "rings", from: "#E8622A", to: "#FFC9A8", image: "/blog/react-native-vs-flutter.jpg" },
  },
  {
    id: "core-web-vitals",
    category: "web",
    date: "2026-08-27",
    cover: { variant: "bars", from: "#3355E0", to: "#AFC2FF", image: "/blog/core-web-vitals.jpg" },
  },
  {
    id: "digital-transformation-roadmap",
    category: "strategy",
    date: "2026-08-05",
    cover: { variant: "waves", from: "#0B0B10", to: "#6E6E7A", image: "/blog/digital-transformation-roadmap.jpg" },
  },
];
