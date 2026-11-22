import type { Copy } from "./content";
import type { AttendanceStatus, DemoState, Exam, ExamResult, Lesson, Notice, Role, Route, ViewId } from "./model";

/** Fills `{name}` placeholders. */
export function fmt(template: string, params: Record<string, string | number> = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => (key in params ? String(params[key]) : `{${key}}`));
}

const parts = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
};

/** Day of week (0 = Sunday) of an ISO date, computed in UTC so it is the same everywhere. */
export const weekdayOf = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();

export const addDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

export function formatDate(copy: Copy, iso: string, kind: "long" | "short" | "full" = "long") {
  const { y, m, d } = parts(iso);
  const month = kind === "short" ? copy.date.monthsShort[m] : copy.date.months[m];
  return fmt(copy.date[kind], { d, m: month, y, w: copy.date.weekdays[weekdayOf(iso)] });
}

export function monthYear(copy: Copy, iso: string) {
  const { y, m } = parts(iso);
  return fmt(copy.date.monthYear, { m: copy.date.monthsTitle[m], y });
}

export function timeAgo(copy: Copy, minutes: number) {
  if (minutes <= 0) return copy.date.justNow;
  if (minutes < 60) return fmt(copy.date.minutesAgo, { n: minutes });
  if (minutes < 1440) return fmt(copy.date.hoursAgo, { n: Math.round(minutes / 60) });
  if (minutes < 2880) return copy.date.yesterday;
  return fmt(copy.date.daysAgo, { n: Math.round(minutes / 1440) });
}

export const pad = (n: number) => String(n).padStart(2, "0");

export function lessonState(lesson: Lesson, today: string): "completed" | "today" | "upcoming" {
  return lesson.date < today ? "completed" : lesson.date === today ? "today" : "upcoming";
}

export function attendanceRate(records: (AttendanceStatus | undefined)[]) {
  const eligible = records.filter((s): s is AttendanceStatus => !!s && s !== "excused");
  if (!eligible.length) return null;
  return Math.round((eligible.filter((s) => s === "present" || s === "late").length / eligible.length) * 100);
}

export function percentOf(result: ExamResult, exam: Exam | undefined) {
  return Math.round((result.score / (exam?.max ?? 100)) * 100);
}

export function scoreLabel(result: ExamResult, exam: Exam | undefined) {
  return exam?.scoring === "band" ? result.score.toFixed(1) : `${result.score}%`;
}

/** Views each role may open. */
export const roleViews: Record<Role, ViewId[]> = {
  student: ["dashboard", "schedule", "attendance", "exams", "exam", "results", "result", "assignments", "assignment", "materials", "notifications", "profile"],
  teacher: ["dashboard", "schedule", "attendance", "groups", "group", "students", "student", "exams", "exam", "results", "result", "assignments", "assignment", "materials", "notifications"],
  manager: ["dashboard", "students", "student", "teachers", "groups", "group", "schedule", "attendance", "exams", "exam", "results", "result", "assignments", "assignment", "materials", "notifications"],
};

/** Sidebar entry that stays highlighted for a detail view. */
export const navParent: Partial<Record<ViewId, ViewId>> = {
  exam: "exams",
  result: "results",
  assignment: "assignments",
  student: "students",
  group: "groups",
};

export function parseHash(hash: string): Route | null {
  const [view, id] = hash.replace(/^#\/?/, "").split("/");
  const all = new Set<string>(Object.values(roleViews).flat());
  if (!view || !all.has(view)) return null;
  return { view: view as ViewId, id: id ? decodeURIComponent(id) : undefined };
}

export const routeHash = (route: Route) => `#/${route.view}${route.id ? `/${encodeURIComponent(route.id)}` : ""}`;

/** Light shape check for persisted state. */
export function isDemoState(value: unknown): value is DemoState {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<DemoState>;
  return (
    Array.isArray(v.exams) &&
    Array.isArray(v.results) &&
    Array.isArray(v.assignments) &&
    Array.isArray(v.submissions) &&
    Array.isArray(v.notices) &&
    !!v.attendance &&
    typeof v.attendance === "object" &&
    (v.attempt === null || typeof v.attempt === "object")
  );
}

export const initials = (n: number) => pad(n);

/** Localized title and body of a notification. */
export function noticeText(copy: Copy, notice: Notice) {
  const kind = copy.notifications.kinds[notice.kind];
  const params: Record<string, string | number> = { ...notice.params };
  for (const key of ["due", "date"]) {
    const v = params[key];
    if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) params[key] = formatDate(copy, v, key === "due" ? "short" : "long");
  }
  if (typeof params.student === "number") params.student = fmt(copy.people.student, { n: pad(params.student) });
  return { title: fmt(kind.title, params), body: fmt(kind.body, params) };
}
