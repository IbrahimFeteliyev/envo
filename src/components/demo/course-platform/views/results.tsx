"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import clsx from "clsx";
import { ArrowRight, CheckCircle2, Clock, FileCheck2, GraduationCap, Save, TrendingUp } from "lucide-react";
import s from "../course.module.css";
import { BarList, LineChart, ScoreRing } from "../charts";
import { fmt, formatDate, percentOf, scoreLabel } from "../lib";
import type { ExamResult } from "../model";
import { useCourse } from "../store";
import { BackLink, Badge, Btn, Card, DataTable, Empty, PageHead, Person, Progress, SearchBox, Select, Stat } from "../ui";
import { OnlineResult, resultTone } from "./exams";

export function ResultsList() {
  const { copy, role, data, go, exam, group, me, visibleStudents, visibleGroupIds, studentName, students } = useCourse();
  const [search, setSearch] = useState("");
  const [groupId, setGroupId] = useState("");
  const [status, setStatus] = useState("");
  const isStudent = role === "student";
  const mine = data.results.filter((r) => (isStudent ? r.studentId === me.id : visibleStudents.some((x) => x.id === r.studentId)) && exam(r.examId));
  const rows = mine
    .filter((r) => {
      const e = exam(r.examId)!;
      return (
        `${e.name} ${studentName(r.studentId)}`.toLowerCase().includes(search.toLowerCase()) &&
        (!groupId || e.groupId === groupId) &&
        (!status || r.status === status)
      );
    })
    .sort((a, b) => exam(b.examId)!.date.localeCompare(exam(a.examId)!.date) || a.studentId.localeCompare(b.studentId));

  const completed = mine.filter((r) => r.status !== "pending").sort((a, b) => exam(a.examId)!.date.localeCompare(exam(b.examId)!.date));
  const curve = completed.map((r) => ({ label: exam(r.examId)!.name.split(" · ")[0], values: [percentOf(r, exam(r.examId))] }));
  const homeworkTotal = data.assignments.filter((a) => a.groupId === me.groupId).length;
  const homeworkDone = data.submissions.filter((x) => x.studentId === me.id).length;
  const pending = mine.filter((r) => r.status === "pending").length;
  const passed = mine.filter((r) => r.status === "passed").length;
  const graded = mine.length - pending;

  const byGroup = visibleGroupIds
    .map((gid) => {
      const rs = mine.filter((r) => exam(r.examId)?.groupId === gid && r.status !== "pending" && exam(r.examId)?.scoring === "percent");
      return { gid, value: rs.length ? Math.round(rs.reduce((sum, r) => sum + r.score, 0) / rs.length) : 0, n: rs.length };
    })
    .filter((x) => x.n > 0);

  return (
    <>
      <PageHead title={isStudent ? copy.results.titleStudent : copy.results.title} description={isStudent ? copy.results.descriptionStudent : copy.results.description} />
      {isStudent ? (
        <div className={s.gridMain}>
          <Card title={copy.results.curve} subtitle={copy.results.curveSub}>
            {curve.length ? (
              <LineChart label={copy.results.curve} points={curve} series={[{ name: copy.common.score, color: "#1d7f5c" }]} min={40} max={100} />
            ) : (
              <Empty title={copy.results.noData} />
            )}
          </Card>
          <Card className={s.insight}>
            <span className={s.eyebrow}>{copy.results.glanceEyebrow}</span>
            <h2 style={{ fontSize: 19, marginBottom: 8 }}>{copy.results.glanceTitle}</h2>
            <Progress value={group(me.groupId).progress} label={copy.results.levelProgress} />
            <Progress value={me.average} label={copy.results.examAverage} />
            <Progress value={me.attendance} label={copy.results.attendance} />
            <Progress value={(homeworkDone / Math.max(1, homeworkTotal)) * 100} label={copy.results.homework} />
          </Card>
        </div>
      ) : (
        <>
          <div className={s.stats}>
            <Stat label={copy.results.total} value={mine.length} icon={<FileCheck2 size={16} />} />
            <Stat accent label={copy.results.pending} value={pending} icon={<Clock size={16} />} />
            <Stat label={copy.results.passed} value={passed} icon={<CheckCircle2 size={16} />} />
            <Stat label={copy.results.passRate} value={`${Math.round((passed / Math.max(1, graded)) * 100)}%`} sub={copy.results.passRateSub} icon={<TrendingUp size={16} />} />
          </div>
          {byGroup.length > 1 && (
            <Card title={copy.results.byGroup} subtitle={copy.results.byGroupSub} className={s.mtCard}>
              <BarList label={copy.results.byGroup} max={100} rows={byGroup.map((x) => ({ label: `${x.gid} · ${group(x.gid).level}`, value: x.value, display: `${x.value}%` }))} />
            </Card>
          )}
        </>
      )}
      <Card>
        <div className={s.filters}>
          <SearchBox value={search} onChange={setSearch} placeholder={isStudent ? copy.exams.search : copy.results.search} />
          {!isStudent && (
            <Select label={copy.common.group} value={groupId} onChange={setGroupId} options={[{ value: "", label: copy.common.allGroups }, ...visibleGroupIds.map((id) => ({ value: id, label: id }))]} />
          )}
          <Select label={copy.common.status} value={status} onChange={setStatus} options={[{ value: "", label: copy.common.allStatuses }, ...Object.entries(copy.status.result).map(([value, label]) => ({ value, label }))]} />
        </div>
        <DataTable
          label={isStudent ? copy.results.titleStudent : copy.results.title}
          rows={rows}
          rowKey={(r) => r.id}
          onOpen={(r) => go({ view: "result", id: r.id })}
          columns={[
            ...(!isStudent
              ? [
                  {
                    label: copy.common.student,
                    render: (r: ExamResult) => <Person n={students.find((x) => x.id === r.studentId)?.n ?? 0} name={studentName(r.studentId)} sub={exam(r.examId)?.groupId} size="sm" />,
                  },
                ]
              : []),
            {
              label: copy.common.exam,
              render: (r: ExamResult) => (
                <span className={s.stack}>
                  <strong>{exam(r.examId)?.name}</strong>
                  <small>{copy.examTypes[exam(r.examId)!.type]}</small>
                </span>
              ),
            },
            { label: copy.common.date, render: (r: ExamResult) => formatDate(copy, exam(r.examId)!.date) },
            { label: copy.common.score, render: (r: ExamResult) => (r.status === "pending" ? <span className={s.muted}>{copy.results.awaiting}</span> : <strong>{scoreLabel(r, exam(r.examId))}</strong>) },
            { label: copy.common.status, render: (r: ExamResult) => <Badge tone={resultTone(r.status)}>{copy.status.result[r.status]}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

export function ResultDetail({ id }: { id?: string }) {
  const { copy, role, data, me, visibleStudents } = useCourse();
  const result = data.results.find((r) => r.id === id);
  const allowed = !!result && (role === "student" ? result.studentId === me.id : visibleStudents.some((x) => x.id === result.studentId));
  if (!result || !allowed) return <Empty title={copy.common.unavailable} />;
  if (result.online) return <OnlineResult result={result} />;
  return <ResultReview key={result.id} result={result} />;
}

function ResultReview({ result }: { result: ExamResult }) {
  const { copy, role, setData, go, exam, group, studentName, teacherName, students, toast, addNotice, catalog } = useCourse();
  const e = exam(result.examId)!;
  const g = group(e.groupId);
  const student = students.find((x) => x.id === result.studentId)!;
  const [score, setScore] = useState(result.status === "pending" ? "" : String(result.score));
  const [feedback, setFeedback] = useState(result.feedback ?? "");
  const pending = result.status === "pending";
  const band = e.scoring === "band";
  const max = band ? 9 : 100;
  const pct = percentOf(result, e);
  const components = Object.entries(result.components).filter(([, v]) => v !== undefined) as [string, number][];

  const save = (ev: FormEvent) => {
    ev.preventDefault();
    const value = Number(score);
    if (score === "" || Number.isNaN(value) || value < 0 || value > max || !feedback.trim()) {
      toast(fmt(copy.results.toastInvalid, { max }));
      return;
    }
    const key = e.type === "speaking" ? "speaking" : e.type === "writing" ? "writing" : null;
    setData((d) => ({
      ...d,
      results: d.results.map((r) =>
        r.id === result.id
          ? { ...r, score: value, feedback: feedback.trim(), status: value >= e.passing ? "passed" : "failed", components: key ? { ...r.components, [key]: value } : r.components }
          : r,
      ),
    }));
    if (result.studentId === catalog.me.student) addNotice({ role: "student", kind: "resultReady", params: { exam: e.name, score: value }, target: { view: "result", id: result.id } });
    toast(copy.results.toastSaved);
  };

  return (
    <>
      <BackLink label={copy.results.allResults} onClick={() => go({ view: "results" })} />
      <PageHead eyebrow={copy.results.detailEyebrow} title={e.name} description={`${studentName(student.id)} · ${e.groupId} · ${formatDate(copy, e.date)}`} />
      <section className={clsx(s.card, s.resultHero)}>
        <ScoreRing
          percent={pending ? 0 : pct}
          value={pending ? "—" : band ? result.score.toFixed(1) : String(result.score)}
          sub={pending ? copy.results.awaiting : `/ ${max}`}
          color={result.status === "failed" ? "#b4513f" : "#1d7f5c"}
        />
        <div className={s.resultCopy}>
          <Badge tone={resultTone(result.status)}>{copy.status.result[result.status]}</Badge>
          <h2>{pending ? copy.results.pendingTitle : result.status === "passed" ? copy.results.passedTitle : copy.results.failedTitle}</h2>
          <p>{pending ? copy.results.pendingText : fmt(copy.results.scoreText, { score: scoreLabel(result, e) })}</p>
        </div>
      </section>
      <div className={s.two}>
        <Card title={band ? copy.results.breakdownBand : copy.results.breakdown} subtitle={copy.results.breakdownSub}>
          <div className={s.cardBody}>
            {components.length ? (
              components.map(([k, v]) => (
                <div key={k}>
                  <div className={s.progressHead} style={{ marginTop: 12 }}>
                    <span>{copy.skills[k as keyof typeof copy.skills] ?? k}</span>
                    <strong>{band ? v.toFixed(1) : `${v}%`}</strong>
                  </div>
                  <Progress value={(v / max) * 100} />
                </div>
              ))
            ) : (
              <p className={s.muted}>{copy.results.pendingText}</p>
            )}
            {result.response && (
              <div className={s.mt}>
                <h3 style={{ fontSize: 14, marginBottom: 8 }}>{copy.results.response}</h3>
                <div className={s.submissionText}>{result.response}</div>
              </div>
            )}
            {result.feedback && (
              <div className={s.feedbackBox}>
                <h3>{copy.results.feedback}</h3>
                <p>{result.feedback}</p>
                <small>
                  {teacherName(g.teacherId)} · {copy.roleTitles.teacher}
                </small>
              </div>
            )}
          </div>
        </Card>
        {role === "student" ? (
          <Card title={copy.results.notes} subtitle={copy.results.notesSub}>
            <div className={s.cardBody}>
              <span className={s.softIcon} aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <p className={s.mt}>{result.feedback ?? copy.results.defaultFeedback}</p>
              <div className={s.mt}>
                <Btn onClick={() => go({ view: "materials" })}>
                  {copy.results.openMaterials}
                  <ArrowRight size={15} aria-hidden="true" />
                </Btn>
              </div>
            </div>
          </Card>
        ) : (
          <Card title={copy.results.evaluation} subtitle={copy.results.evaluationSub}>
            <form className={clsx(s.cardBody, s.form)} onSubmit={save}>
              <label className={s.field}>
                {fmt(copy.results.scoreLabel, { max })}
                <input className={s.input} type="number" inputMode="decimal" min={0} max={max} step={band ? 0.5 : 1} required value={score} onChange={(ev) => setScore(ev.target.value)} />
              </label>
              <label className={s.field}>
                {copy.results.feedbackLabel}
                <textarea className={s.input} rows={5} required value={feedback} placeholder={copy.results.feedbackPlaceholder} onChange={(ev) => setFeedback(ev.target.value)} />
              </label>
              <div>
                <button type="submit" className={clsx(s.btn, s.btnPrimary)}>
                  <Save size={16} aria-hidden="true" />
                  {copy.results.saveReview}
                </button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
