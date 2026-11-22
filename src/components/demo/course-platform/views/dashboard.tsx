"use client";

import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, ClipboardCheck, Clock, FileCheck2, GraduationCap, Layers, MapPin, NotebookPen, TrendingUp, Users } from "lucide-react";
import clsx from "clsx";
import s from "../course.module.css";
import { BarList, LineChart } from "../charts";
import { fmt, formatDate, lessonState, monthYear, percentOf } from "../lib";
import { useCourse } from "../store";
import { Badge, Btn, Card, PageHead, Person, Progress, Stat, TextLink } from "../ui";
import { examTone } from "./exams";

const LEVELS = ["Beginner", "Elementary", "Pre-Intermediate", "Intermediate", "Upper-Intermediate", "Advanced"];
const CEFR: Record<string, string> = { Beginner: "A1", Elementary: "A2", "Pre-Intermediate": "B1", Intermediate: "B1+", "Upper-Intermediate": "B2", Advanced: "C1" };

export function Dashboard() {
  const { copy, role, catalog, data, go, group, exam, visibleGroupIds, visibleStudents, students, me, teacherName, studentName } = useCourse();
  const d = copy.dashboard;
  const today = catalog.today;
  const isStudent = role === "student";
  const lessons = catalog.lessons.filter((l) => visibleGroupIds.includes(l.groupId));
  const todayLessons = lessons.filter((l) => l.date === today);
  const nextLessons = lessons.filter((l) => l.date >= today).slice(0, 4);
  const upcomingExams = data.exams
    .filter((e) => visibleGroupIds.includes(e.groupId) && (e.status === "scheduled" || e.status === "available" || e.status === "inProgress"))
    .sort((a, b) => a.date.localeCompare(b.date));
  const avg = (key: "attendance" | "average") => Math.round(visibleStudents.reduce((sum, x) => sum + x[key], 0) / Math.max(1, visibleStudents.length));
  const avgAttendance = isStudent ? me.attendance : avg("attendance");
  const avgScore = isStudent ? me.average : avg("average");

  const myResults = data.results
    .filter((r) => r.studentId === me.id && r.status !== "pending")
    .map((r) => ({ r, e: exam(r.examId)! }))
    .filter((x) => x.e)
    .sort((a, b) => b.e.date.localeCompare(a.e.date));
  const onlineDone = data.results.some((r) => r.examId === catalog.test.examId && r.studentId === me.id);
  const pendingHomework = data.assignments
    .filter((a) => visibleGroupIds.includes(a.groupId) && !data.submissions.some((x) => x.assignmentId === a.id && x.studentId === me.id))
    .sort((a, b) => a.due.localeCompare(b.due));
  const pendingReviews =
    data.results.filter((r) => r.status === "pending" && visibleStudents.some((x) => x.id === r.studentId)).length +
    data.submissions.filter((x) => x.status === "submitted" && visibleGroupIds.includes(data.assignments.find((a) => a.id === x.assignmentId)?.groupId ?? "")).length;

  const strip = isStudent ? (onlineDone ? d.strip.studentDone : d.strip.student) : d.strip[role];
  const stripGo = () => {
    if (isStudent) {
      const done = data.results.find((r) => r.examId === catalog.test.examId && r.studentId === me.id);
      go(done ? { view: "result", id: done.id } : { view: "exam", id: catalog.test.examId });
    } else go(role === "teacher" ? { view: "assignments" } : { view: "groups" });
  };

  const trend = catalog.trend.map((p, i, all) =>
    i === all.length - 1 ? { label: copy.date.monthsShort[p.month], values: [avgScore, avgAttendance] } : { label: copy.date.monthsShort[p.month], values: [p.score, p.attendance] },
  );

  const myGroups = catalog.groups.filter((g) => visibleGroupIds.includes(g.id));
  const activeGroups = catalog.groups.filter((g) => g.status === "active");
  const pool = role === "manager" ? students : visibleStudents;
  const levelRows = LEVELS.filter((lv) => role === "manager" || myGroups.some((g) => g.level === lv)).map((lv) => ({
    label: `${CEFR[lv]} · ${lv}`,
    value: pool.filter((x) => group(x.groupId).level === lv).length,
  }));

  const myGroup = group(me.groupId);
  const firstScore = myResults.at(-1)?.r.score ?? 0;
  const lastScore = myResults[0] ? percentOf(myResults[0].r, myResults[0].e) : 0;

  return (
    <>
      <PageHead
        eyebrow={formatDate(copy, today, "full")}
        title={d.titles[role]}
        description={d.descriptions[role]}
        actions={
          <Btn onClick={() => go({ view: "schedule" })}>
            <CalendarDays size={16} aria-hidden="true" />
            {monthYear(copy, today)}
          </Btn>
        }
      />

      <div className={s.strip}>
        <div>
          <span className={s.stripIcon} aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <div>
            <strong>{strip.title}</strong>
            <p>{strip.text}</p>
          </div>
        </div>
        <button type="button" className={s.stripCta} onClick={stripGo}>
          {strip.cta}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className={s.stats}>
        {role === "manager" && (
          <>
            <Stat accent label={d.stats.activeStudents} value={students.filter((x) => group(x.groupId).status === "active").length} sub={fmt(d.stats.activeStudentsSub, { n: new Set(activeGroups.map((g) => g.course)).size })} icon={<Users size={16} />} />
            <Stat label={d.stats.teachers} value={catalog.teachers.length} sub={fmt(d.stats.teachersSub, { n: activeGroups.length })} icon={<GraduationCap size={16} />} />
            <Stat label={d.stats.activeGroups} value={activeGroups.length} sub={d.stats.activeGroupsSub} icon={<Layers size={16} />} />
            <Stat label={d.stats.todayLessons} value={todayLessons.length} sub={todayLessons[0] ? fmt(d.stats.todayLessonsSub, { time: todayLessons[0].time.slice(0, 5) }) : d.stats.noLessonsToday} icon={<CalendarDays size={16} />} />
          </>
        )}
        {role === "teacher" && (
          <>
            <Stat accent label={d.stats.myStudents} value={visibleStudents.length} sub={fmt(d.stats.myStudentsSub, { n: myGroups.length })} icon={<Users size={16} />} />
            <Stat label={d.stats.myGroups} value={myGroups.length} sub={myGroups.map((g) => g.level).join(" · ")} icon={<Layers size={16} />} />
            <Stat label={d.stats.todayLessons} value={todayLessons.length} sub={todayLessons[0] ? fmt(d.stats.todayLessonsSub, { time: todayLessons[0].time.slice(0, 5) }) : d.stats.noLessonsToday} icon={<CalendarDays size={16} />} />
            <Stat label={d.stats.pendingReviews} value={pendingReviews} sub={d.stats.pendingReviewsSub} icon={<NotebookPen size={16} />} />
          </>
        )}
        {isStudent && (
          <>
            <Stat accent label={d.stats.courseProgress} value={`${myGroup.progress}%`} sub={fmt(d.stats.courseProgressSub, { level: myGroup.level })} icon={<BookOpen size={16} />} />
            <Stat label={d.stats.attendance} value={`${me.attendance}%`} sub={d.stats.attendanceSub} icon={<ClipboardCheck size={16} />} />
            <Stat label={d.stats.examAverage} value={`${me.average}%`} sub={d.stats.examAverageSub} icon={<TrendingUp size={16} />} />
            <Stat
              label={d.stats.pendingHomework}
              value={pendingHomework.length}
              sub={pendingHomework[0] ? fmt(d.stats.pendingHomeworkSub, { date: formatDate(copy, pendingHomework[0].due, "short") }) : d.stats.noHomework}
              icon={<NotebookPen size={16} />}
            />
          </>
        )}
      </div>

      {!isStudent && (
        <div className={s.summary}>
          <span>
            <ClipboardCheck size={16} aria-hidden="true" />
            <strong>{avgAttendance}%</strong> {d.summary.attendance}
          </span>
          <span>
            <TrendingUp size={16} aria-hidden="true" />
            <strong>{avgScore}%</strong> {d.summary.score}
          </span>
          <span>
            <FileCheck2 size={16} aria-hidden="true" />
            <strong>{upcomingExams.length}</strong> {d.summary.exams}
          </span>
          <TextLink onClick={() => go({ view: "results" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
            {d.summary.link}
          </TextLink>
        </div>
      )}

      <div className={s.gridMain}>
        <Card title={isStudent ? d.chartTitleStudent : d.chartTitle} subtitle={isStudent ? d.chartSubStudent : d.chartSub} action={<span className={s.badge}>{`${trend[0].label} – ${trend.at(-1)!.label} 2026`}</span>}>
          <div className={s.chartLegend}>
            <span>
              <i className={s.legendLine} aria-hidden="true" />
              {d.legendScore}
            </span>
            <span>
              <i className={clsx(s.legendLine, s.legendDash)} aria-hidden="true" />
              {d.legendAttendance}
            </span>
            <strong>
              {avgScore}%<small>{d.current}</small>
            </strong>
          </div>
          <LineChart
            label={isStudent ? d.chartTitleStudent : d.chartTitle}
            points={trend}
            series={[
              { name: d.legendScore, color: "#1d7f5c" },
              { name: d.legendAttendance, color: "#8fb04a", dashed: true },
            ]}
          />
          <div className={s.cardFoot}>
            <span>
              <i className={s.dot} aria-hidden="true" />
              {d.chartFoot}
            </span>
            <TextLink onClick={() => go({ view: "results" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
              {d.chartLink}
            </TextLink>
          </div>
        </Card>

        {isStudent ? (
          <Card title={d.myCourse} subtitle={d.myCourseSub}>
            <div className={s.course}>
              <span className={s.courseMark} aria-hidden="true">
                Aa
              </span>
              <h3>{copy.courses[myGroup.course]}</h3>
              <p className={s.muted}>
                {myGroup.cefr} · {myGroup.level} · {myGroup.id}
              </p>
              <Progress value={myGroup.progress} label={d.levelCompletion} />
              <div style={{ margin: "16px 0 18px" }}>
                <Person n={1} name={teacherName(myGroup.teacherId)} sub={d.yourTeacher} />
              </div>
              <Btn full onClick={() => go({ view: "results" })}>
                {copy.nav.results}
                <ArrowRight size={15} aria-hidden="true" />
              </Btn>
            </div>
          </Card>
        ) : (
          <Card title={d.levelsTitle} subtitle={d.levelsSub} action={<span className={s.muted}>{fmt(copy.common.studentsN, { n: pool.length })}</span>}>
            <BarList label={d.levelsTitle} rows={levelRows} />
            <div className={s.cardFoot}>
              <span>{fmt(copy.common.groupsN, { n: myGroups.length })}</span>
              <TextLink onClick={() => go({ view: "groups" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
                {copy.common.viewAll}
              </TextLink>
            </div>
          </Card>
        )}
      </div>

      <div className={s.gridLower}>
        <Card
          title={isStudent ? d.lessonsTitleStudent : d.lessonsTitle}
          subtitle={d.lessonsSub}
          action={
            <TextLink onClick={() => go({ view: "schedule" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
              {d.fullSchedule}
            </TextLink>
          }
        >
          <div className={s.listPad}>
            {nextLessons.map((l) => {
              const g = group(l.groupId);
              const state = lessonState(l, today);
              const [, mm, dd] = l.date.split("-");
              return (
                <button
                  key={l.id}
                  type="button"
                  className={s.lessonRow}
                  onClick={() => go(!isStudent && state !== "upcoming" ? { view: "attendance", id: l.id } : { view: "schedule" })}
                >
                  <span className={clsx(s.dateTile, state === "today" && s.dateToday)} aria-hidden="true">
                    <span>{copy.date.monthsShort[Number(mm) - 1]}</span>
                    <strong>{Number(dd)}</strong>
                  </span>
                  <span className={s.lessonCopy}>
                    <span className={s.lessonTitle}>
                      {l.title} <span className={s.muted}>· {g.id}</span>
                    </span>
                    <span className={s.lessonMeta}>
                      <span>
                        <Clock size={13} aria-hidden="true" />
                        {formatDate(copy, l.date, "short")}, {l.time}
                      </span>
                      <span>
                        <MapPin size={13} aria-hidden="true" />
                        {fmt(copy.common.roomN, { n: g.room })}
                      </span>
                      {!isStudent && <span>{teacherName(g.teacherId)}</span>}
                    </span>
                  </span>
                  <Badge tone={state === "today" ? "green" : "amber"}>{copy.status.lesson[state]}</Badge>
                </button>
              );
            })}
          </div>
          <div className={s.cardFoot}>
            <span>
              <i className={s.dot} aria-hidden="true" />
              {d.timezone}
            </span>
          </div>
        </Card>

        <Card
          title={d.examsTitle}
          subtitle={d.examsSub}
          action={
            <TextLink onClick={() => go({ view: "exams" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
              {copy.common.viewAll}
            </TextLink>
          }
        >
          <div className={s.listPad}>
            {upcomingExams.slice(0, 4).map((e) => (
              <button key={e.id} type="button" className={s.activityRow} onClick={() => go({ view: "exam", id: e.id })}>
                <span className={s.softIcon} aria-hidden="true">
                  <FileCheck2 size={18} />
                </span>
                <span className={s.stack} style={{ minWidth: 0 }}>
                  <strong>{e.name}</strong>
                  <small>
                    {e.groupId} · {formatDate(copy, e.date, "short")} · {fmt(copy.date.minutes, { n: e.duration })}
                  </small>
                </span>
                <span style={{ marginLeft: "auto" }}>
                  <Badge tone={examTone(e.status)}>{copy.status.exam[e.status]}</Badge>
                </span>
              </button>
            ))}
            {!upcomingExams.length && <p className={s.muted}>{d.noExams}</p>}
          </div>
          <div className={s.cardFoot}>
            <span>{fmt(d.examsFoot, { n: upcomingExams.length })}</span>
          </div>
        </Card>
      </div>

      <div className={s.gridLower}>
        <Card
          title={isStudent ? d.recentResults : d.recentActivity}
          action={
            <TextLink onClick={() => go({ view: isStudent ? "results" : "students" })} icon={<ArrowUpRight size={14} aria-hidden="true" />}>
              {copy.common.viewAll}
            </TextLink>
          }
        >
          <div className={s.listPad}>
            {isStudent
              ? myResults.slice(0, 4).map(({ r, e }) => (
                  <button key={r.id} type="button" className={s.activityRow} onClick={() => go({ view: "result", id: r.id })}>
                    <span className={s.softIcon} aria-hidden="true">
                      <TrendingUp size={17} />
                    </span>
                    <span className={s.stack}>
                      <strong>{e.name}</strong>
                      <small>{formatDate(copy, e.date, "long")}</small>
                    </span>
                    <b>{percentOf(r, e)}%</b>
                  </button>
                ))
              : [...visibleStudents]
                  .sort((a, b) => b.average - a.average)
                  .slice(0, 4)
                  .map((x) => (
                    <button key={x.id} type="button" className={s.activityRow} onClick={() => go({ view: "student", id: x.id })}>
                      <Person n={x.n} name={studentName(x.id)} sub={`${x.groupId} · ${group(x.groupId).level}`} size="sm" />
                      <b>{x.average}%</b>
                    </button>
                  ))}
          </div>
        </Card>
        <Card className={s.insight}>
          <span className={s.eyebrow}>{d.insightEyebrow}</span>
          <h2>{d.insightTitle}</h2>
          <p>{isStudent ? fmt(d.insightStudent, { n: Math.max(0, lastScore - firstScore) }) : d.insightStaff}</p>
          <TextLink onClick={() => go({ view: isStudent ? "results" : "students" })} icon={<ArrowRight size={15} aria-hidden="true" />}>
            {d.insightLink}
          </TextLink>
        </Card>
      </div>
    </>
  );
}
