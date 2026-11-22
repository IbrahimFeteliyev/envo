import type { ComponentType } from "react";
import type { DemoId } from "@/content/types";
import CoursePlatformDemo from "./course-platform";
import LanguageSchoolDemo from "./language-school";
import LiftRentalDemo from "./lift-rental";
import type { DemoProps } from "./types";

/** Demo id → its full-page component. Each demo lives in its own folder with its own copy and styles. */
export const demoComponents: Record<DemoId, ComponentType<DemoProps>> = {
  "language-school": LanguageSchoolDemo,
  "course-platform": CoursePlatformDemo,
  "lift-rental": LiftRentalDemo,
};
