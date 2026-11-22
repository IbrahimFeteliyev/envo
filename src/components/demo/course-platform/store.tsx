"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { Locale } from "@/i18n/config";
import type { Copy } from "./content";
import { attendanceRate, fmt, isDemoState, parseHash, percentOf, roleViews, routeHash } from "./lib";
import type { Catalog, DemoState, Exam, Group, Notice, Role, Route, Student, Teacher } from "./model";

const DATA_KEY = "envo-demo-course-state-v1";
const ROLE_KEY = "envo-demo-course-role-v1";

export interface AcademicStudent extends Student {
  name: string;
}

interface CourseContext {
  locale: Locale;
  copy: Copy;
  catalog: Catalog;
  data: DemoState;
  setData: Dispatch<SetStateAction<DemoState>>;
  role: Role;
  setRole: (role: Role) => void;
  route: Route;
  go: (route: Route) => void;
  toast: (message: string) => void;
  resetDemo: () => void;
  picker: boolean;
  setPicker: (open: boolean) => void;
  /** Lookups and derived records. */
  group: (id: string) => Group;
  teacher: (id: string) => Teacher;
  exam: (id: string) => Exam | undefined;
  studentName: (id: string) => string;
  teacherName: (id: string) => string;
  visibleGroupIds: string[];
  students: AcademicStudent[];
  visibleStudents: AcademicStudent[];
  me: AcademicStudent;
  addNotice: (notice: Omit<Notice, "id" | "ago" | "read">) => void;
  message: { text: string; id: number } | null;
}

const Ctx = createContext<CourseContext | null>(null);

export function useCourse() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useCourse must be used inside CourseProvider");
  return value;
}

/** Shorthand for templates: `t(copy.x, {n: 1})`. */
export const t = fmt;

export function CourseProvider({
  locale,
  copy,
  catalog,
  seed,
  children,
}: {
  locale: Locale;
  copy: Copy;
  catalog: Catalog;
  seed: DemoState;
  children: ReactNode;
}) {
  const [data, setData] = useState<DemoState>(seed);
  const [role, setRoleState] = useState<Role>("manager");
  const [route, setRoute] = useState<Route>({ view: "dashboard" });
  const [picker, setPicker] = useState(false);
  const [message, setMessage] = useState<{ text: string; id: number } | null>(null);
  // Becomes true once the browser copy has been restored; writes wait for it so the seed never
  // overwrites stored progress (also safe with Strict Mode's double effects).
  const [ready, setReady] = useState(false);
  const noticeSeq = useRef(0);

  // Restore the browser copy of the demo after hydration (server render always uses the seed).
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(DATA_KEY) || "null");
      if (isDemoState(stored)) setData(stored);
      const storedRole = localStorage.getItem(ROLE_KEY);
      if (storedRole === "student" || storedRole === "teacher" || storedRole === "manager") setRoleState(storedRole);
    } catch {
      /* storage unavailable: keep the seed */
    }
    const fromHash = parseHash(window.location.hash);
    if (fromHash) setRoute(fromHash);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
      localStorage.setItem(ROLE_KEY, role);
    } catch {
      /* quota or privacy mode: the demo keeps working in memory */
    }
  }, [ready, data, role]);

  // Mirror the current view in the URL hash (no navigation, no scroll jump).
  useEffect(() => {
    if (!ready) return;
    const url = route.view === "dashboard" && !route.id ? window.location.pathname + window.location.search : routeHash(route);
    if (url === window.location.hash || (url.startsWith("/") && !window.location.hash)) return;
    try {
      window.history.replaceState(null, "", url);
    } catch {
      /* ignore */
    }
  }, [ready, route]);

  useEffect(() => {
    const onHash = () => {
      const next = parseHash(window.location.hash);
      if (next) setRoute(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(null), 3800);
    return () => window.clearTimeout(timer);
  }, [message]);

  const toast = useCallback((text: string) => setMessage({ text, id: Date.now() }), []);

  const go = useCallback((next: Route) => {
    setRoute(next);
    setPicker(false);
    if (typeof window !== "undefined" && window.scrollY > 0) window.scrollTo({ top: 0 });
  }, []);

  const setRole = useCallback(
    (next: Role) => {
      setRoleState(next);
      setRoute((current) => (roleViews[next].includes(current.view) && !current.id ? current : { view: "dashboard" }));
      setPicker(false);
      toast(fmt(copy.shell.toastRole, { role: copy.roles[next] }));
      if (window.scrollY > 0) window.scrollTo({ top: 0 });
    },
    [copy, toast],
  );

  const resetDemo = useCallback(() => {
    setData(seed);
    setRoute({ view: "dashboard" });
    toast(copy.shell.toastReset);
  }, [seed, toast, copy]);

  const lookups = useMemo(() => {
    const groups = new Map(catalog.groups.map((g) => [g.id, g]));
    const teachers = new Map(catalog.teachers.map((x) => [x.id, x]));
    const studentsById = new Map(catalog.students.map((s) => [s.id, s]));
    return { groups, teachers, studentsById };
  }, [catalog]);

  const studentName = useCallback(
    (id: string) => fmt(copy.people.student, { n: String(lookups.studentsById.get(id)?.n ?? 0).padStart(2, "0") }),
    [copy, lookups],
  );
  const teacherName = useCallback(
    (id: string) => fmt(copy.people.teacher, { n: String(lookups.teachers.get(id)?.n ?? 0).padStart(2, "0") }),
    [copy, lookups],
  );

  const examMap = useMemo(() => new Map(data.exams.map((e) => [e.id, e])), [data.exams]);

  const students = useMemo<AcademicStudent[]>(() => {
    const lessonGroup = new Map(catalog.lessons.map((l) => [l.id, l.groupId]));
    return catalog.students.map((s) => {
      const records = Object.entries(data.attendance)
        .filter(([lessonId]) => lessonGroup.get(lessonId) === s.groupId)
        .map(([, rec]) => rec[s.id]);
      const results = data.results.filter((r) => r.studentId === s.id && r.status !== "pending");
      const avg = results.length ? Math.round(results.reduce((sum, r) => sum + percentOf(r, examMap.get(r.examId)), 0) / results.length) : s.average;
      return { ...s, name: studentName(s.id), attendance: attendanceRate(records) ?? s.attendance, average: avg };
    });
  }, [catalog, data.attendance, data.results, examMap, studentName]);

  const visibleGroupIds = useMemo(
    () =>
      catalog.groups
        .filter((g) => (role === "manager" ? true : role === "teacher" ? g.teacherId === catalog.me.teacher : g.id === lookups.studentsById.get(catalog.me.student)?.groupId))
        .map((g) => g.id),
    [catalog, role, lookups],
  );

  const visibleStudents = useMemo(() => students.filter((s) => visibleGroupIds.includes(s.groupId)), [students, visibleGroupIds]);
  const me = useMemo(() => students.find((s) => s.id === catalog.me.student)!, [students, catalog]);

  const addNotice = useCallback(
    (notice: Omit<Notice, "id" | "ago" | "read">) =>
      setData((d) => ({ ...d, notices: [{ ...notice, id: `n-${Date.now()}-${(noticeSeq.current += 1)}`, ago: 0, read: false }, ...d.notices] })),
    [],
  );

  const value: CourseContext = {
    locale,
    copy,
    catalog,
    data,
    setData,
    role,
    setRole,
    route,
    go,
    toast,
    resetDemo,
    picker,
    setPicker,
    group: (id) => lookups.groups.get(id)!,
    teacher: (id) => lookups.teachers.get(id)!,
    exam: (id) => examMap.get(id),
    studentName,
    teacherName,
    visibleGroupIds,
    students,
    visibleStudents,
    me,
    addNotice,
    message,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
