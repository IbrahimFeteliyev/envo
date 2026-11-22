"use client";

import { useState } from "react";
import clsx from "clsx";
import { CalendarDays, Check, ChevronLeft, ChevronRight, ClipboardCheck, Clock, List, MapPin, Save, Users } from "lucide-react";
import s from "../course.module.css";
import { addDays, attendanceRate, fmt, formatDate, lessonState, monthYear } from "../lib";
import type { AttendanceStatus, Lesson } from "../model";
import { useCourse } from "../store";
import type { Tone } from "../ui";
import { Badge, Btn, Card, DataTable, Empty, PageHead, Person, Select, Stat } from "../ui";

const STATUSES: AttendanceStatus[] = ["present", "absent", "late", "excused"];
export const attendanceTone: Record<AttendanceStatus, Tone> = { present: "green", absent: "red", late: "amber", excused: "blue" };
const courseClass = { general: "", exam: "ev1", business: "ev2" } as const;

export function Schedule() {
  const { copy, role, catalog, go, group, visibleGroupIds, teacherName } = useCourse();
  const [offset, setOffset] = useState(0);
  const [groupId, setGroupId] = useState("");
  const [mode, setMode] = useState<"week" | "list">("week");
  const isStudent = role === "student";
  // The anchor week starts on Monday 7 September 2026.
  const start = addDays("2026-09-07", offset * 7);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const lessons = catalog.lessons.filter((l) => visibleGroupIds.includes(l.groupId) && (!groupId || l.groupId === groupId) && l.date >= days[0] && l.date <= days[6]);
  const open = (l: Lesson) => go({ view: "attendance", id: l.id });
  const clickable = (l: Lesson) => !isStudent && lessonState(l, catalog.today) !== "upcoming";
  const range = `${formatDate(copy, days[0], "short")} – ${formatDate(copy, days[6], "short")}`;

  return (
    <>
      <PageHead
        title={role === "teacher" ? copy.schedule.titleTeacher : copy.schedule.title}
        description={copy.schedule.description}
        actions={
          visibleGroupIds.length > 1 ? (
            <Select label={copy.common.group} value={groupId} onChange={setGroupId} options={[{ value: "", label: copy.common.allGroups }, ...visibleGroupIds.map((id) => ({ value: id, label: `${id} · ${group(id).level}` }))]} />
          ) : undefined
        }
      />
      <Card>
        <div className={s.calToolbar}>
          <div className={s.calTitle}>
            <CalendarDays size={19} aria-hidden="true" />
            <h2>{monthYear(copy, days[0])}</h2>
            <span>{range}</span>
          </div>
          <div className={s.calControls}>
            <Btn small onClick={() => setOffset(0)} disabled={offset === 0}>
              {copy.schedule.today}
            </Btn>
            <button type="button" className={s.iconBtn} onClick={() => setOffset(offset - 1)} aria-label={copy.schedule.prevWeek}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className={s.iconBtn} onClick={() => setOffset(offset + 1)} aria-label={copy.schedule.nextWeek}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <div className={s.segmented} role="group" aria-label={copy.schedule.view}>
              <button type="button" aria-pressed={mode === "week"} onClick={() => setMode("week")}>
                <CalendarDays size={14} aria-hidden="true" />
                {copy.schedule.week}
              </button>
              <button type="button" aria-pressed={mode === "list"} onClick={() => setMode("list")}>
                <List size={14} aria-hidden="true" />
                {copy.schedule.list}
              </button>
            </div>
          </div>
        </div>
        {mode === "week" ? (
          <div className={s.calScroll}>
            <div className={s.week}>
              {days.map((day) => {
                const dayLessons = lessons.filter((l) => l.date === day);
                const [, , dd] = day.split("-");
                return (
                  <div key={day} className={clsx(s.day, day === catalog.today && s.dayToday)}>
                    <div className={s.dayHead}>
                      <span>{copy.date.weekdaysShort[new Date(`${day}T00:00:00Z`).getUTCDay()]}</span>
                      <strong>{Number(dd)}</strong>
                    </div>
                    <div className={s.dayBody}>
                      {dayLessons.map((l) => {
                        const g = group(l.groupId);
                        const state = lessonState(l, catalog.today);
                        const body = (
                          <>
                            <span>{l.time}</span>
                            <strong>
                              {g.id} · {g.cefr}
                            </strong>
                            <em>{l.title}</em>
                            {!isStudent && <span>{teacherName(g.teacherId)}</span>}
                            <span>
                              <MapPin size={11} aria-hidden="true" />
                              {fmt(copy.common.roomN, { n: g.room })}
                            </span>
                            <Badge tone={state === "completed" ? "neutral" : state === "today" ? "green" : "amber"}>{copy.status.lesson[state]}</Badge>
                          </>
                        );
                        const cls = clsx(s.event, courseClass[g.course] && s[courseClass[g.course]]);
                        return clickable(l) ? (
                          <button key={l.id} type="button" className={cls} onClick={() => open(l)}>
                            {body}
                          </button>
                        ) : (
                          <div key={l.id} className={cls}>
                            {body}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : lessons.length ? (
          <DataTable
            label={copy.schedule.title}
            rows={lessons}
            rowKey={(l) => l.id}
            onOpen={isStudent ? undefined : (l) => clickable(l) && open(l)}
            columns={[
              { label: copy.common.lesson, render: (l) => <strong>{l.title}</strong> },
              { label: copy.common.date, render: (l) => formatDate(copy, l.date, "full") },
              { label: copy.common.group, render: (l) => `${l.groupId} · ${group(l.groupId).level}` },
              { label: copy.common.teacher, render: (l) => teacherName(group(l.groupId).teacherId) },
              { label: copy.common.time, render: (l) => l.time },
              { label: copy.common.room, render: (l) => group(l.groupId).room },
              {
                label: copy.common.status,
                render: (l) => {
                  const st = lessonState(l, catalog.today);
                  return <Badge tone={st === "completed" ? "neutral" : st === "today" ? "green" : "amber"}>{copy.status.lesson[st]}</Badge>;
                },
              },
            ]}
          />
        ) : (
          <Empty title={copy.schedule.empty} />
        )}
        <div className={s.calLegend}>
          <span>
            <i className={s.swatch} aria-hidden="true" />
            {copy.courses.general}
          </span>
          <span>
            <i className={s.swatch} style={{ background: "#8ea9c3" }} aria-hidden="true" />
            {copy.courses.exam}
          </span>
          <span>
            <i className={s.swatch} style={{ background: "#c3ae6c" }} aria-hidden="true" />
            {copy.courses.business}
          </span>
          <span>{isStudent ? copy.schedule.hintStudent : copy.schedule.hintStaff}</span>
        </div>
      </Card>
    </>
  );
}

export function Attendance({ id }: { id?: string }) {
  const { role } = useCourse();
  return role === "student" ? <StudentAttendance /> : <StaffAttendance lessonId={id} />;
}

function StudentAttendance() {
  const { copy, catalog, data, me, group, teacherName } = useCourse();
  const records = catalog.lessons
    .filter((l) => l.groupId === me.groupId && data.attendance[l.id]?.[me.id])
    .map((l) => ({ ...l, status: data.attendance[l.id]![me.id]! }));
  const rate = attendanceRate(records.map((r) => r.status)) ?? 0;
  const count = (st: AttendanceStatus) => records.filter((r) => r.status === st).length;
  return (
    <>
      <PageHead title={copy.attendance.titleStudent} description={copy.attendance.descriptionStudent} />
      <div className={s.stats}>
        <Stat accent label={copy.attendance.overall} value={`${rate}%`} sub={copy.attendance.overallSub} icon={<ClipboardCheck size={16} />} />
        <Stat label={copy.attendance.total} value={records.length} icon={<CalendarDays size={16} />} />
        <Stat label={copy.attendance.present} value={count("present")} icon={<Check size={16} />} />
        <Stat label={copy.attendance.other} value={`${count("absent")} / ${count("late")} / ${count("excused")}`} icon={<Clock size={16} />} />
      </div>
      <Card title={copy.attendance.history} subtitle={copy.attendance.historySub}>
        <div className={s.chips} role="list" aria-label={copy.attendance.history}>
          {records.map((r) => (
            <span
              key={r.id}
              role="listitem"
              title={`${formatDate(copy, r.date)}: ${copy.status.attendance[r.status]}`}
              aria-label={`${formatDate(copy, r.date)}: ${copy.status.attendance[r.status]}`}
              className={clsx(r.status === "absent" && s.chipAbsent, r.status === "late" && s.chipLate, r.status === "excused" && s.chipExcused)}
            >
              {Number(r.date.slice(-2))}
            </span>
          ))}
        </div>
        <DataTable
          label={copy.attendance.history}
          rows={[...records].reverse()}
          rowKey={(r) => r.id}
          columns={[
            { label: copy.common.date, render: (r) => formatDate(copy, r.date) },
            { label: copy.common.lesson, render: (r) => r.title },
            { label: copy.common.teacher, render: (r) => teacherName(group(r.groupId).teacherId) },
            { label: copy.common.time, render: (r) => r.time },
            { label: copy.common.status, render: (r) => <Badge tone={attendanceTone[r.status]}>{copy.status.attendance[r.status]}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

function StaffAttendance({ lessonId }: { lessonId?: string }) {
  const { copy, catalog, go, group, visibleGroupIds } = useCourse();
  const today = catalog.today;
  const past = catalog.lessons.filter((l) => visibleGroupIds.includes(l.groupId) && l.date <= today);
  const requested = past.find((l) => l.id === lessonId);
  const fallback =
    requested ??
    past.find((l) => l.date === today) ??
    [...past].reverse().find((l) => l.groupId === visibleGroupIds[0]) ??
    past.at(-1);
  const groupId = fallback?.groupId ?? visibleGroupIds[0];
  const groupLessons = past.filter((l) => l.groupId === groupId).reverse();
  const selected = fallback;

  return (
    <>
      <PageHead title={copy.attendance.title} description={copy.attendance.description} />
      <div className={clsx(s.filters, s.filtersBare)}>
        <label className={s.inlineField}>
          {copy.common.group}
          <Select
            label={copy.common.group}
            value={groupId}
            onChange={(v) => go({ view: "attendance", id: past.filter((l) => l.groupId === v).at(-1)?.id })}
            options={visibleGroupIds.filter((id) => past.some((l) => l.groupId === id)).map((id) => ({ value: id, label: `${id} · ${group(id).level}` }))}
          />
        </label>
        <label className={s.inlineField}>
          {copy.attendance.lesson}
          <Select
            label={copy.attendance.lesson}
            value={selected?.id ?? ""}
            onChange={(v) => go({ view: "attendance", id: v })}
            options={groupLessons.map((l) => ({ value: l.id, label: `${formatDate(copy, l.date, "short")} · ${l.title}` }))}
          />
        </label>
      </div>
      {selected ? <Register key={selected.id} lesson={selected} /> : <Empty title={copy.attendance.noLessons} />}
    </>
  );
}

function Register({ lesson }: { lesson: Lesson }) {
  const { copy, catalog, data, setData, group, students, toast, studentName } = useCourse();
  const g = group(lesson.groupId);
  const roster = students.filter((x) => x.groupId === g.id);
  const saved = data.attendance[lesson.id];
  const [draft, setDraft] = useState<Partial<Record<string, AttendanceStatus>>>(saved ?? {});
  const [dirty, setDirty] = useState(false);
  const marked = roster.filter((x) => draft[x.id]).length;
  const state = lessonState(lesson, catalog.today);

  const save = () => {
    if (roster.some((x) => !draft[x.id])) {
      toast(copy.attendance.toastIncomplete);
      return;
    }
    setData((d) => ({
      ...d,
      attendance: { ...d.attendance, [lesson.id]: draft },
      notices: d.notices.map((n) => (n.kind === "attendanceReminder" && n.params.group === g.id ? { ...n, read: true } : n)),
    }));
    setDirty(false);
    toast(copy.attendance.toastSaved);
  };

  return (
    <>
      <div className={clsx(s.card, s.lessonBanner)}>
        <span className={s.softIcon} aria-hidden="true">
          <CalendarDays size={20} />
        </span>
        <div>
          <h2>{lesson.title}</h2>
          <p>
            {formatDate(copy, lesson.date, "full")} · {lesson.time} · {fmt(copy.common.roomN, { n: g.room })} · {g.id}
          </p>
        </div>
        <Badge tone={saved ? "green" : "amber"}>{saved ? copy.status.saved : copy.status.notMarked}</Badge>
        {state === "today" && <Badge tone="green">{copy.status.lesson.today}</Badge>}
      </div>
      <div className={s.stats}>
        {STATUSES.map((st) => (
          <Stat
            key={st}
            label={copy.status.attendance[st]}
            value={roster.filter((x) => draft[x.id] === st).length}
            icon={st === "present" ? <Check size={16} /> : st === "absent" ? <Users size={16} /> : <Clock size={16} />}
            accent={st === "present"}
          />
        ))}
      </div>
      <Card>
        <div className={s.registerHead}>
          <div>
            <h2>{copy.attendance.register}</h2>
            <p>
              {fmt(copy.attendance.registerMeta, { total: roster.length, marked })}
              {dirty && <span className={s.unsaved}> · {copy.attendance.unsaved}</span>}
            </p>
          </div>
          <div className={s.headActions}>
            <Btn
              small
              onClick={() => {
                setDraft(Object.fromEntries(roster.map((x) => [x.id, "present"])));
                setDirty(true);
              }}
            >
              <Check size={15} aria-hidden="true" />
              {copy.attendance.markAll}
            </Btn>
            <Btn primary small onClick={save} disabled={!dirty}>
              <Save size={15} aria-hidden="true" />
              {copy.attendance.save}
            </Btn>
          </div>
        </div>
        <DataTable
          label={copy.attendance.register}
          rows={roster}
          rowKey={(x) => x.id}
          pageSize={30}
          columns={[
            { label: copy.common.student, render: (x) => <Person n={x.n} name={studentName(x.id)} sub={x.id} /> },
            {
              label: copy.attendance.statusCol,
              render: (x) => (
                <div className={s.attOptions} role="group" aria-label={`${studentName(x.id)}: ${copy.attendance.statusCol}`}>
                  {STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={clsx(s.attBtn, s[st])}
                      aria-pressed={draft[x.id] === st}
                      onClick={() => {
                        setDraft((d) => ({ ...d, [x.id]: st }));
                        setDirty(true);
                      }}
                    >
                      {draft[x.id] === st && <Check size={13} aria-hidden="true" />}
                      {copy.status.attendance[st]}
                    </button>
                  ))}
                </div>
              ),
            },
            { label: copy.directory.attendance, render: (x) => <strong>{x.attendance}%</strong> },
          ]}
        />
      </Card>
    </>
  );
}
