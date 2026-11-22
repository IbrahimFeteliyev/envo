import type { DemoText } from "../types";

/**
 * Envo demos. The sample businesses are generic: no real company, person,
 * logo or contact detail. Never present a demo as client work and never add
 * results, reviews or real contact details here.
 */
export const demos: DemoText[] = [
  {
    id: "language-school",
    slug: "language-school",
    name: "Language school demo",
    industry: "Language school",
    cardText:
      "Course catalogue, level check and trial lesson sign-up — a one-page site that shows the key flows of a language school.",
    features: ["Course catalogue", "Level check", "Trial lesson sign-up"],
    metaDescription:
      "Language school demo: a sample site with a course catalogue, an interactive level check and a trial lesson sign-up flow. Envo demo.",
  },
  {
    id: "course-platform",
    slug: "course-management-system",
    name: "Course management system demo",
    industry: "Training centre",
    cardText:
      "Separate workspaces for students, teachers and managers: schedule, attendance, online exams and results in one panel.",
    features: ["Role-based workspaces", "Schedule & attendance", "Online exams"],
    metaDescription:
      "Course management system demo: student, teacher and manager workspaces with attendance, online exams and results. Envo demo.",
  },
  {
    id: "lift-rental",
    slug: "equipment-rental",
    name: "Equipment rental demo",
    industry: "Equipment rental",
    cardText:
      "Equipment fleet, selection by working height and an order request — a site that shows the key flows of a rental service.",
    features: ["Equipment catalogue", "Pick by height", "Order request"],
    metaDescription:
      "Equipment rental demo: an aerial platform catalogue, selection by working height and an order request flow. Envo demo.",
  },
];
