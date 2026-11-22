"use client";

import { useState } from "react";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, ClipboardCheck, Clock, GraduationCap, Layers, Lock, MapPin, NotebookPen, Users } from "lucide-react";
import s from "../course.module.css";
import { fmt, formatDate, scoreLabel } from "../lib";
import type { Group } from "../model";
import { useCourse } from "../store";
import { Avatar, BackLink, Badge, Btn, Card, DataTable, Empty, PageHead, Person, Progress, SearchBox, Select, Stat } from "../ui";
import { examTone, resultTone } from "./exams";
import { attendanceTone } from "./schedule";

function useDays() {
  const { copy } = useCourse();
  return (g: Group) => g.days.map((d) => copy.date.weekdaysShort[d]).join(" / ");
}

export function StudentsList() {
  const { copy, go, group, visibleStudents, visibleGroupIds, studentName, teacherName } = useCourse();
  const p = copy.directory;
  const [search, setSearch] = useState("");
  const [groupId, setGroupId] = useState("");
  const rows = visibleStudents.filter((x) => `${studentName(x.id)} ${x.id}`.toLowerCase().includes(search.toLowerCase()) && (!groupId || x.groupId === groupId));
  return (
    <>
      <PageHead
        title={p.studentsTitle}
        description={p.studentsText}
        actions={
          <span className={s.badge}>
            <Users size={13} aria-hidden="true" />
            {fmt(copy.common.studentsN, { n: visibleStudents.length })}
          </span>
        }
      />
      <Card>
        <div className={s.filters}>
          <SearchBox value={search} onChange={setSearch} placeholder={p.studentsSearch} />
          <Select label={copy.common.group} value={groupId} onChange={setGroupId} options={[{ value: "", label: copy.common.allGroups }, ...visibleGroupIds.map((id) => ({ value: id, label: `${id} · ${group(id).level}` }))]} />
        </div>
        <DataTable
        label={p.studentsTitle}
        rows={rows}
        rowKey={(x) => x.id}
        onOpen={(x) => go({ view: "student", id: x.id })}
        columns={[
          { label: copy.common.student, render: (x) => <Person n={x.n} name={studentName(x.id)} sub={x.id} /> },
          {
            label: p.courseLevel,
            render: (x) => (
              <span className={s.stack}>
                <strong>{copy.courses[group(x.groupId).course]}</strong>
                <small>
                  {group(x.groupId).cefr} · {group(x.groupId).level}
                </small>
              </span>
            ),
          },
          { label: copy.common.group, render: (x) => x.groupId },
          { label: copy.common.teacher, render: (x) => teacherName(group(x.groupId).teacherId) },
          { label: p.attendance, render: (x) => <strong style={{ color: x.attendance < 80 ? "#b4513f" : "#2f7a4b" }}>{x.attendance}%</strong> },
          { label: p.average, render: (x) => `${x.average}%` },
          { label: copy.common.status, render: () => <Badge tone="green">{copy.status.active}</Badge> },
        ]}
      />
      </Card>
    </>
  );
}

export function StudentDetail({ id, profile }: { id?: string; profile?: boolean }) {
  const { copy, role, data, catalog, go, group, exam, students, visibleStudents, me, studentName, teacherName } = useCourse();
  const p = copy.directory;
  const days = useDays();
  const student = profile ? me : students.find((x) => x.id === id);
  if (!student || (!profile && !visibleStudents.some((x) => x.id === student.id))) return <Empty title={copy.common.unavailable} />;
  const g = group(student.groupId);
  const results = data.results.filter((r) => r.studentId === student.id && exam(r.examId)).sort((a, b) => exam(b.examId)!.date.localeCompare(exam(a.examId)!.date));
  const lessons = catalog.lessons
    .filter((l) => l.groupId === g.id && l.date < catalog.today)
    .slice(-8)
    .reverse();
  const homeworkTotal = data.assignments.filter((a) => a.groupId === g.id).length;
  const homeworkDone = data.submissions.filter((x) => x.studentId === student.id).length;
  return (
    <>
      {!profile && <BackLink label={p.allStudents} onClick={() => go({ view: "students" })} />}
      <PageHead eyebrow={p.profileEyebrow} title={profile ? copy.nav.profile : studentName(student.id)} />
      <section className={clsx(s.card, s.profile)}>
        <Avatar n={student.n} size="lg" />
        <div>
          <h2>{studentName(student.id)}</h2>
          <p>
            {student.id} · {fmt(p.joined, { date: formatDate(copy, student.enrolled) })}
          </p>
          <div className={s.profileMeta}>
            <span>
              <Lock size={13} aria-hidden="true" />
              {p.contactHidden}
            </span>
          </div>
        </div>
        <Badge tone="green">{copy.status.active}</Badge>
      </section>
      <div className={s.stats}>
        <Stat accent label={p.levelProgress} value={`${g.progress}%`} sub={`${g.cefr} · ${g.level}`} icon={<BookOpen size={16} />} />
        <Stat label={p.examAverage} value={`${student.average}%`} icon={<GraduationCap size={16} />} />
        <Stat label={p.attendance} value={`${student.attendance}%`} icon={<ClipboardCheck size={16} />} />
        <Stat label={p.homework} value={`${Math.round((homeworkDone / Math.max(1, homeworkTotal)) * 100)}%`} sub={p.homeworkSub} icon={<NotebookPen size={16} />} />
      </div>
      <div className={s.two}>
        <Card title={p.enrolment}>
          <div className={s.cardBody}>
            <dl className={s.details}>
              <div>
                <dt>{copy.common.course}</dt>
                <dd>{copy.courses[g.course]}</dd>
              </div>
              <div>
                <dt>{copy.common.group}</dt>
                <dd>
                  {role === "student" ? (
                    g.id
                  ) : (
                    <button type="button" className={s.textLink} onClick={() => go({ view: "group", id: g.id })}>
                      {g.id}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </dd>
              </div>
              <div>
                <dt>{copy.common.teacher}</dt>
                <dd>{teacherName(g.teacherId)}</dd>
              </div>
              <div>
                <dt>{p.schedule}</dt>
                <dd>{days(g)}</dd>
              </div>
              <div>
                <dt>{p.classTime}</dt>
                <dd>{g.time}</dd>
              </div>
              <div>
                <dt>{copy.common.room}</dt>
                <dd>{g.room}</dd>
              </div>
            </dl>
            <Progress value={g.progress} label={p.courseProgress} />
          </div>
        </Card>
        <Card title={p.examHistory}>
          <div style={{ marginTop: 14 }}>
            <DataTable
              label={p.examHistory}
              rows={results}
              rowKey={(r) => r.id}
              pageSize={6}
              onOpen={(r) => go({ view: "result", id: r.id })}
              columns={[
                {
                  label: copy.common.exam,
                  render: (r) => (
                    <span className={s.stack}>
                      <strong>{exam(r.examId)!.name}</strong>
                      <small>{formatDate(copy, exam(r.examId)!.date, "short")}</small>
                    </span>
                  ),
                },
                { label: copy.common.score, render: (r) => (r.status === "pending" ? "—" : scoreLabel(r, exam(r.examId))) },
                { label: copy.common.status, render: (r) => <Badge tone={resultTone(r.status)}>{copy.status.result[r.status]}</Badge> },
              ]}
            />
          </div>
        </Card>
      </div>
      <Card title={p.lessonHistory} subtitle={p.lessonHistorySub}>
        <div style={{ marginTop: 14 }}>
          <DataTable
            label={p.lessonHistory}
            rows={lessons}
            rowKey={(l) => l.id}
            columns={[
              { label: copy.common.date, render: (l) => formatDate(copy, l.date, "full") },
              { label: copy.common.lesson, render: (l) => l.title },
              {
                label: copy.common.status,
                render: (l) => {
                  const st = data.attendance[l.id]?.[student.id];
                  return st ? <Badge tone={attendanceTone[st]}>{copy.status.attendance[st]}</Badge> : <Badge>{copy.status.notMarked}</Badge>;
                },
              },
            ]}
          />
        </div>
      </Card>
    </>
  );
}

export function GroupsList() {
  const { copy, catalog, go, visibleGroupIds, students, teacherName } = useCourse();
  const p = copy.directory;
  const days = useDays();
  const [search, setSearch] = useState("");
  const groups = catalog.groups.filter((g) => visibleGroupIds.includes(g.id) && `${g.id} ${g.level} ${copy.courses[g.course]}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <PageHead
        title={p.groupsTitle}
        description={p.groupsText}
        actions={
          <span className={s.badge}>
            <Layers size={13} aria-hidden="true" />
            {fmt(copy.common.groupsN, { n: visibleGroupIds.length })}
          </span>
        }
      />
      <div className={clsx(s.filters, s.filtersBare)}>
        <SearchBox value={search} onChange={setSearch} placeholder={p.groupsSearch} />
      </div>
      {groups.length ? (
        <div className={s.cardGrid}>
          {groups.map((g) => {
            const count = students.filter((x) => x.groupId === g.id).length;
            return (
              <button key={g.id} type="button" className={clsx(s.card, s.tile)} onClick={() => go({ view: "group", id: g.id })}>
                <span className={s.tileTop}>
                  <span className={s.groupCode}>{g.id}</span>
                  <Badge tone={g.status === "active" ? "green" : "amber"}>{copy.status.group[g.status]}</Badge>
                </span>
                <h2>
                  {copy.courses[g.course]} · {g.cefr}
                </h2>
                <p>{g.level}</p>
                <Person n={Number(g.teacherId.slice(-2))} name={teacherName(g.teacherId)} size="sm" />
                <span className={s.groupFacts}>
                  <span>
                    <CalendarDays size={14} aria-hidden="true" />
                    {days(g)}
                  </span>
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    {g.time}
                  </span>
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {fmt(copy.common.roomN, { n: g.room })}
                  </span>
                </span>
                <span className={s.progressHead} style={{ margin: 0 }}>
                  <span>{fmt(p.capacity, { n: count, cap: g.capacity })}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <Progress value={(count / g.capacity) * 100} />
              </button>
            );
          })}
        </div>
      ) : (
        <Card>
          <Empty title={copy.common.noResults} text={copy.common.noResultsText} />
        </Card>
      )}
    </>
  );
}

export function GroupDetail({ id }: { id?: string }) {
  const { copy, catalog, data, go, visibleGroupIds, students, studentName, teacherName } = useCourse();
  const p = copy.directory;
  const days = useDays();
  const g = catalog.groups.find((x) => x.id === id);
  if (!g || !visibleGroupIds.includes(g.id)) return <Empty title={copy.common.unavailable} />;
  const roster = students.filter((x) => x.groupId === g.id);
  const recent = catalog.lessons
    .filter((l) => l.groupId === g.id && l.date <= catalog.today)
    .slice(-6)
    .reverse();
  const exams = data.exams.filter((e) => e.groupId === g.id).sort((a, b) => b.date.localeCompare(a.date));
  const count = (lessonId: string, st: string) => Object.values(data.attendance[lessonId] ?? {}).filter((v) => v === st).length;
  return (
    <>
      <BackLink label={p.allGroups} onClick={() => go({ view: "groups" })} />
      <PageHead eyebrow={`${copy.courses[g.course]} · ${g.id}`} title={`${g.id} · ${g.level}`} description={`${teacherName(g.teacherId)} · ${days(g)} · ${g.time}`} />
      <section className={clsx(s.card, s.profile)}>
        <span className={s.groupCode}>{g.id}</span>
        <Badge tone={g.status === "active" ? "green" : "amber"}>{copy.status.group[g.status]}</Badge>
        <span className={s.profileMeta} style={{ marginTop: 0 }}>
          <span>
            <Users size={14} aria-hidden="true" />
            {fmt(p.capacity, { n: roster.length, cap: g.capacity })}
          </span>
          <span>
            <MapPin size={14} aria-hidden="true" />
            {fmt(copy.common.roomN, { n: g.room })}
          </span>
          <span>
            <CalendarDays size={14} aria-hidden="true" />
            {days(g)}
          </span>
        </span>
        {g.status === "active" && (
          <Btn primary onClick={() => go({ view: "attendance", id: recent[0]?.id })}>
            {p.markAttendance}
            <ArrowRight size={15} aria-hidden="true" />
          </Btn>
        )}
      </section>
      <div className={s.two}>
        <Card title={p.groupInfo}>
          <div className={s.cardBody}>
            <dl className={s.details}>
              <div>
                <dt>{copy.common.course}</dt>
                <dd>{copy.courses[g.course]}</dd>
              </div>
              <div>
                <dt>{copy.common.level}</dt>
                <dd>
                  {g.cefr} · {g.level}
                </dd>
              </div>
              <div>
                <dt>{copy.common.teacher}</dt>
                <dd>{teacherName(g.teacherId)}</dd>
              </div>
              <div>
                <dt>{p.start}</dt>
                <dd>{formatDate(copy, g.start)}</dd>
              </div>
              <div>
                <dt>{p.end}</dt>
                <dd>{formatDate(copy, g.end)}</dd>
              </div>
              <div>
                <dt>{p.classSchedule}</dt>
                <dd>
                  {days(g)} · {g.time}
                </dd>
              </div>
            </dl>
            <Progress value={g.progress} label={p.curriculum} />
          </div>
        </Card>
        <Card title={p.roster}>
          <div style={{ marginTop: 14 }}>
            {roster.length ? (
              <DataTable
                label={p.roster}
                rows={roster}
                rowKey={(x) => x.id}
                onOpen={(x) => go({ view: "student", id: x.id })}
                columns={[
                  { label: copy.common.student, render: (x) => <Person n={x.n} name={studentName(x.id)} sub={x.id} size="sm" /> },
                  { label: p.attendance, render: (x) => `${x.attendance}%` },
                  { label: p.average, render: (x) => `${x.average}%` },
                ]}
              />
            ) : (
              <Empty title={p.noStudents} />
            )}
          </div>
        </Card>
      </div>
      {recent.length > 0 && (
        <Card title={p.recentLessons} className={s.mtCard}>
          <div style={{ marginTop: 14 }}>
            <DataTable
              label={p.recentLessons}
              rows={recent}
              rowKey={(l) => l.id}
              onOpen={(l) => go({ view: "attendance", id: l.id })}
              columns={[
                { label: copy.common.lesson, render: (l) => <strong>{l.title}</strong> },
                { label: copy.common.date, render: (l) => formatDate(copy, l.date, "full") },
                { label: p.presentShort, render: (l) => count(l.id, "present") },
                { label: p.lateShort, render: (l) => count(l.id, "late") },
                { label: p.absentShort, render: (l) => count(l.id, "absent") },
                { label: copy.common.status, render: (l) => (data.attendance[l.id] ? <Badge tone="green">{copy.status.saved}</Badge> : <Badge tone="amber">{copy.status.notMarked}</Badge>) },
              ]}
            />
          </div>
        </Card>
      )}
      {exams.length > 0 && (
        <Card title={p.groupExams} className={s.mtCard}>
          <div style={{ marginTop: 14 }}>
            <DataTable
              label={p.groupExams}
              rows={exams}
              rowKey={(e) => e.id}
              onOpen={(e) => go({ view: "exam", id: e.id })}
              columns={[
                { label: copy.common.exam, render: (e) => <strong>{e.name}</strong> },
                { label: copy.common.type, render: (e) => copy.examTypes[e.type] },
                { label: copy.common.date, render: (e) => formatDate(copy, e.date) },
                { label: copy.common.status, render: (e) => <Badge tone={examTone(e.status)}>{copy.status.exam[e.status]}</Badge> },
              ]}
            />
          </div>
        </Card>
      )}
    </>
  );
}

export function TeachersList() {
  const { copy, catalog, go, students, teacherName } = useCourse();
  const p = copy.directory;
  return (
    <>
      <PageHead title={p.teachersTitle} description={p.teachersText} />
      <Card>
        <DataTable
          label={p.teachersTitle}
          rows={catalog.teachers}
          rowKey={(t) => t.id}
          columns={[
            { label: copy.common.teacher, render: (t) => <Person n={t.n} name={teacherName(t.id)} sub={copy.courses[t.specialty]} /> },
            {
              label: p.teacherGroups,
              render: (t) => (
                <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
                  {catalog.groups
                    .filter((g) => g.teacherId === t.id)
                    .map((g) => (
                      <button key={g.id} type="button" className={s.groupCode} onClick={() => go({ view: "group", id: g.id })}>
                        {g.id}
                      </button>
                    ))}
                </span>
              ),
            },
            { label: copy.common.students, render: (t) => students.filter((x) => catalog.groups.find((g) => g.id === x.groupId)?.teacherId === t.id).length },
            { label: p.todayLessons, render: (t) => catalog.lessons.filter((l) => l.date === catalog.today && catalog.groups.find((g) => g.id === l.groupId)?.teacherId === t.id).length },
            { label: p.contact, render: () => <span className={s.muted}>{copy.common.demoHidden}</span> },
            { label: copy.common.status, render: () => <Badge tone="green">{copy.status.active}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

