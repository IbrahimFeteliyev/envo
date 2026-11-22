import { DM_Sans, Manrope } from "next/font/google";
import clsx from "clsx";
import type { DemoProps } from "../types";
import CourseApp from "./app";
import { content } from "./content";
import s from "./course.module.css";
import { buildCatalog, buildSeed } from "./data";

// DM Sans has no Cyrillic: its fallback metrics are disabled so Cyrillic glyphs fall through to Manrope.
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-cp-sans", display: "swap", adjustFontFallback: false });
const manrope = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-cp-display", display: "swap" });

/**
 * Course-management demo (adapted from an English-course LMS): role-based workspaces for
 * students, teachers and an academic manager. Server entry: picks the locale's copy and the
 * seed data, then hands everything to one client app. Nothing leaves the browser.
 */
export default function CoursePlatformDemo({ locale, requestHref, labels }: DemoProps) {
  return (
    <div className={clsx(s.root, dmSans.variable, manrope.variable)} data-locale={locale} lang={locale}>
      <CourseApp locale={locale} copy={content[locale]} catalog={buildCatalog()} seed={buildSeed()} labels={labels} requestHref={requestHref} />
    </div>
  );
}
