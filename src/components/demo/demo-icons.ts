import { CalendarCheck2, Languages, Truck, type LucideIcon } from "lucide-react";
import type { DemoId } from "@/content/types";

/** Icon per demo on Envo cards and links (not part of the sample designs). */
export const demoIcons: Record<DemoId, LucideIcon> = {
  "language-school": Languages,
  "course-platform": CalendarCheck2,
  "lift-rental": Truck,
};
