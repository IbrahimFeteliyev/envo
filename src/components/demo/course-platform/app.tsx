"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import s from "./course.module.css";
import type { Copy } from "./content";
import { roleViews } from "./lib";
import type { Catalog, DemoState } from "./model";
import { Drawer, Footer, ResetDialog, RolePicker, Sidebar, Toast, Topbar } from "./shell";
import type { ShellLabels } from "./shell";
import { CourseProvider, useCourse } from "./store";
import { Empty } from "./ui";
import { AssignmentDetail, AssignmentsList } from "./views/assignments";
import { Dashboard } from "./views/dashboard";
import { ExamDetail, ExamsList, useCourseExam } from "./views/exams";
import { Materials, Notifications } from "./views/library";
import { GroupDetail, GroupsList, StudentDetail, StudentsList, TeachersList } from "./views/people";
import { ResultDetail, ResultsList } from "./views/results";
import { Attendance, Schedule } from "./views/schedule";

export default function CourseApp(props: { locale: Locale; copy: Copy; catalog: Catalog; seed: DemoState; labels: ShellLabels; requestHref: string }) {
  return (
    <CourseProvider locale={props.locale} copy={props.copy} catalog={props.catalog} seed={props.seed}>
      <Workspace labels={props.labels} requestHref={props.requestHref} />
    </CourseProvider>
  );
}

function Workspace({ labels, requestHref }: { labels: ShellLabels; requestHref: string }) {
  const { picker } = useCourse();
  const [drawer, setDrawer] = useState(false);
  const [reset, setReset] = useState(false);
  useDeadlineWatcher();

  return (
    <>
      {picker ? (
        <RolePicker labels={labels} requestHref={requestHref} onReset={() => setReset(true)} />
      ) : (
        <div className={s.shell}>
          <Sidebar labels={labels} requestHref={requestHref} onReset={() => setReset(true)} />
          <div className={s.main}>
            <Topbar labels={labels} onMenu={() => setDrawer(true)} onReset={() => setReset(true)} />
            <div className={s.content}>
              <View />
            </div>
            <Footer labels={labels} onReset={() => setReset(true)} />
          </div>
          <Drawer open={drawer} onClose={() => setDrawer(false)} labels={labels} requestHref={requestHref} onReset={() => setReset(true)} />
        </div>
      )}
      <ResetDialog open={reset} onClose={() => setReset(false)} />
      <Toast />
    </>
  );
}

/** Submits the online test automatically when its deadline passes, wherever the user is in the app. */
function useDeadlineWatcher() {
  const { data, submitExam } = useCourseExam();
  const submit = useRef(submitExam);
  useEffect(() => {
    submit.current = submitExam;
  });
  const deadline = data.attempt?.deadlineAt;
  useEffect(() => {
    if (!deadline) return;
    const timer = window.setInterval(() => {
      if (Date.now() >= deadline) {
        window.clearInterval(timer);
        submit.current(true);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [deadline]);
}

function View() {
  const { route, role, copy } = useCourse();
  if (!roleViews[role].includes(route.view)) return <Empty title={copy.common.unavailable} />;
  switch (route.view) {
    case "dashboard":
      return <Dashboard />;
    case "schedule":
      return <Schedule />;
    case "attendance":
      return <Attendance key={role} id={route.id} />;
    case "exams":
      return <ExamsList />;
    case "exam":
      return <ExamDetail key={route.id} id={route.id} />;
    case "results":
      return <ResultsList />;
    case "result":
      return <ResultDetail id={route.id} />;
    case "assignments":
      return <AssignmentsList />;
    case "assignment":
      return <AssignmentDetail id={route.id} />;
    case "students":
      return <StudentsList />;
    case "student":
      return <StudentDetail id={route.id} />;
    case "profile":
      return <StudentDetail profile />;
    case "groups":
      return <GroupsList />;
    case "group":
      return <GroupDetail id={route.id} />;
    case "teachers":
      return <TeachersList />;
    case "materials":
      return <Materials />;
    case "notifications":
      return <Notifications />;
  }
}
