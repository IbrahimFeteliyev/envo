"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, FileCheck2, Flag, RotateCcw, Send, ShieldCheck, Users } from "lucide-react";
import s from "../course.module.css";
import { BarList, ScoreRing } from "../charts";
import { fmt, formatDate, pad, scoreLabel } from "../lib";
import type { Attempt, DemoState, Exam, ExamResult, ExamStatus, OnlineTest, OptionId, QuestionCategory } from "../model";
import { useCourse } from "../store";
import type { Tone } from "../ui";
import { BackLink, Badge, Btn, Card, DataTable, Empty, Modal, PageHead, Person, Progress, SearchBox, Select, Stat } from "../ui";

export const examTone = (status: ExamStatus): Tone =>
  status === "available" ? "green" : status === "completed" ? "blue" : status === "draft" ? "neutral" : "amber";
export const resultTone = (status: ExamResult["status"]): Tone => (status === "passed" ? "green" : status === "pending" ? "amber" : "red");

export const onlineResultId = (examId: string, studentId: string) => `online-${examId}-${studentId}`;

/** Grades an attempt objectively (4 points per question) and returns the new demo state. */
export function gradeAttempt(state: DemoState, test: OnlineTest, studentId: string, studentN: number, auto: boolean, now: number): { next: DemoState; result: ExamResult } | null {
  const attempt = state.attempt;
  if (!attempt) return null;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  const totals: Partial<Record<QuestionCategory, { ok: number; all: number }>> = {};
  for (const q of test.questions) {
    const answer = attempt.answers[q.id];
    const t = (totals[q.category] ??= { ok: 0, all: 0 });
    t.all += 1;
    if (!answer) unanswered += 1;
    else if (answer === q.correct) {
      correct += 1;
      t.ok += 1;
    } else incorrect += 1;
  }
  const score = correct * test.pointsPerQuestion;
  const categories = Object.fromEntries(Object.entries(totals).map(([k, v]) => [k, Math.round((v!.ok / v!.all) * 100)]));
  const result: ExamResult = {
    id: onlineResultId(test.examId, studentId),
    examId: test.examId,
    studentId,
    score,
    status: score >= test.passingScore ? "passed" : "failed",
    components: categories,
    online: {
      correct,
      incorrect,
      unanswered,
      elapsed: Math.min(test.durationMinutes * 60, Math.max(0, Math.round((now - attempt.startedAt) / 1000))),
      answers: attempt.answers,
      auto,
      categories,
    },
  };
  const examName = test.name;
  return {
    result,
    next: {
      ...state,
      attempt: null,
      exams: state.exams.map((e) => (e.id === test.examId ? { ...e, status: "completed" } : e)),
      results: [result, ...state.results.filter((r) => r.id !== result.id)],
      notices: [
        { id: `n-exam-${now}`, role: "teacher", kind: "examSubmitted", params: { student: studentN, exam: examName, score }, ago: 0, read: false, target: { view: "result", id: result.id } },
        ...state.notices.map((n) => (n.kind === "examReady" ? { ...n, read: true } : n)),
      ],
    },
  };
}

export function ExamsList() {
  const { copy, role, data, catalog, go, group, visibleGroupIds, me, students } = useCourse();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [groupId, setGroupId] = useState("");
  const [status, setStatus] = useState("");
  const isStudent = role === "student";
  const rows = data.exams
    .filter((e) => visibleGroupIds.includes(e.groupId) && (!isStudent || e.status !== "draft"))
    .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) && (!type || e.type === type) && (!groupId || e.groupId === groupId) && (!status || e.status === status))
    .sort((a, b) => b.date.localeCompare(a.date));
  const onlineResult = data.results.find((r) => r.id === onlineResultId(catalog.test.examId, me.id));
  const t = catalog.test;
  return (
    <>
      <PageHead title={isStudent ? copy.exams.titleStudent : copy.exams.title} description={isStudent ? copy.exams.descriptionStudent : copy.exams.description} />
      {isStudent && (
        <section className={s.banner}>
          <span className={s.bannerIcon} aria-hidden="true">
            <FileCheck2 size={26} />
          </span>
          <div>
            <span className={s.eyebrow}>{onlineResult ? copy.exams.bannerDone : copy.exams.bannerReady}</span>
            <h2>{t.name}</h2>
            <p>{fmt(copy.exams.bannerMeta, { count: t.questions.length, minutes: t.durationMinutes, points: t.maximumScore })}</p>
          </div>
          <Btn primary onClick={() => go(onlineResult ? { view: "result", id: onlineResult.id } : { view: "exam", id: t.examId })}>
            {onlineResult ? copy.exams.viewResult : copy.exams.view}
            <ArrowRight size={16} aria-hidden="true" />
          </Btn>
        </section>
      )}
      <Card>
        <div className={s.filters}>
          <SearchBox value={search} onChange={setSearch} placeholder={copy.exams.search} />
          <Select label={copy.common.type} value={type} onChange={setType} options={[{ value: "", label: copy.common.allTypes }, ...Object.entries(copy.examTypes).map(([value, label]) => ({ value, label }))]} />
          {!isStudent && (
            <Select label={copy.common.group} value={groupId} onChange={setGroupId} options={[{ value: "", label: copy.common.allGroups }, ...visibleGroupIds.map((id) => ({ value: id, label: id }))]} />
          )}
          <Select label={copy.common.status} value={status} onChange={setStatus} options={[{ value: "", label: copy.common.allStatuses }, ...Object.entries(copy.status.exam).map(([value, label]) => ({ value, label }))]} />
        </div>
        <DataTable
          label={copy.exams.allExams}
          rows={rows}
          rowKey={(e) => e.id}
          onOpen={(e) => go({ view: "exam", id: e.id })}
          columns={[
            {
              label: copy.common.exam,
              render: (e) => (
                <span className={s.person}>
                  <span className={s.softIcon} aria-hidden="true">
                    <FileCheck2 size={17} />
                  </span>
                  <span className={s.stack}>
                    <strong>{e.name}</strong>
                    <small>{copy.courses[group(e.groupId).course]}</small>
                  </span>
                </span>
              ),
            },
            { label: copy.common.type, render: (e) => copy.examTypes[e.type] },
            {
              label: copy.exams.groupLevel,
              render: (e) => (
                <span className={s.stack}>
                  <strong>{e.groupId}</strong>
                  <small>{group(e.groupId).level}</small>
                </span>
              ),
            },
            {
              label: copy.common.date,
              render: (e) => (
                <span className={s.stack}>
                  <strong>{formatDate(copy, e.date)}</strong>
                  <small>
                    {e.time} · {fmt(copy.date.minutes, { n: e.duration })}
                  </small>
                </span>
              ),
            },
            ...(!isStudent ? [{ label: copy.common.students, render: (e: Exam) => students.filter((x) => x.groupId === e.groupId).length }] : []),
            { label: copy.common.status, render: (e) => <Badge tone={examTone(e.status)}>{copy.status.exam[e.status]}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

export function ExamDetail({ id }: { id?: string }) {
  const { copy, role, data, setData, catalog, go, group, exam, visibleGroupIds, students, studentName, teacherName, toast } = useCourse();
  const e = id ? exam(id) : undefined;
  if (!e || !visibleGroupIds.includes(e.groupId) || (role === "student" && e.status === "draft")) return <Empty title={copy.common.unavailable} />;
  if (e.id === catalog.test.examId) return <OnlineTestView exam={e} />;
  const g = group(e.groupId);
  const results = data.results.filter((r) => r.examId === e.id);
  const unit = e.scoring === "band" ? fmt(copy.exams.bands, { n: e.max }) : fmt(copy.common.points, { n: e.max });
  return (
    <>
      <BackLink label={copy.exams.allExams} onClick={() => go({ view: "exams" })} />
      <PageHead
        eyebrow={`${copy.courses[g.course]} · ${copy.examTypes[e.type]}`}
        title={e.name}
        description={`${e.groupId} · ${g.level} · ${formatDate(copy, e.date)}, ${e.time}`}
        actions={
          role !== "student" ? (
            <label className={s.inlineField}>
              {copy.exams.statusLabel}
              <Select
                label={copy.exams.statusLabel}
                value={e.status}
                onChange={(v) => {
                  setData((d) => ({ ...d, exams: d.exams.map((x) => (x.id === e.id ? { ...x, status: v as ExamStatus } : x)) }));
                  toast(copy.exams.toastStatus);
                }}
                options={Object.entries(copy.status.exam).map(([value, label]) => ({ value, label }))}
              />
            </label>
          ) : (
            <Badge tone={examTone(e.status)}>{copy.status.exam[e.status]}</Badge>
          )
        }
      />
      <div className={s.stats}>
        <Stat label={copy.exams.duration} value={fmt(copy.date.minutes, { n: e.duration })} icon={<Clock size={16} />} />
        <Stat label={copy.common.students} value={students.filter((x) => x.groupId === e.groupId).length} icon={<Users size={16} />} />
        <Stat label={copy.exams.maxScore} value={unit} icon={<FileCheck2 size={16} />} />
        <Stat accent label={copy.exams.passing} value={e.scoring === "band" ? e.passing.toFixed(1) : `${e.passing}%`} icon={<ShieldCheck size={16} />} />
      </div>
      <div className={s.two}>
        <Card title={copy.exams.about}>
          <div className={s.cardBody}>
            <p>{fmt(copy.exams.aboutText, { group: e.groupId })}</p>
            <div className={s.mt}>
              <Badge tone={examTone(e.status)}>{copy.status.exam[e.status]}</Badge>
            </div>
          </div>
        </Card>
        <Card title={copy.exams.assigned}>
          <div className={s.cardBody}>
            <span className={s.groupCode}>{g.id}</span>
            <p className={s.muted} style={{ margin: "10px 0 14px" }}>
              {copy.courses[g.course]} · {g.cefr} {g.level}
            </p>
            <Person n={Number(g.teacherId.slice(-2))} name={teacherName(g.teacherId)} sub={copy.roleTitles.teacher} />
            {role !== "student" && (
              <div className={s.mt}>
                <Btn small onClick={() => go({ view: "group", id: g.id })}>
                  {copy.nav.groups}
                  <ArrowRight size={14} aria-hidden="true" />
                </Btn>
              </div>
            )}
          </div>
        </Card>
      </div>
      {role !== "student" && (
        <Card title={copy.exams.results}>
          {results.length ? (
            <DataTable
              label={copy.exams.results}
              rows={results}
              rowKey={(r) => r.id}
              onOpen={(r) => go({ view: "result", id: r.id })}
              columns={[
                { label: copy.common.student, render: (r) => <Person n={students.find((x) => x.id === r.studentId)?.n ?? 0} name={studentName(r.studentId)} size="sm" /> },
                { label: copy.common.score, render: (r) => (r.status === "pending" ? copy.results.awaiting : scoreLabel(r, e)) },
                { label: copy.common.status, render: (r) => <Badge tone={resultTone(r.status)}>{copy.status.result[r.status]}</Badge> },
              ]}
            />
          ) : (
            <Empty title={copy.exams.noResults} />
          )}
        </Card>
      )}
    </>
  );
}

/* ───────── Online test ───────── */

function OnlineTestView({ exam }: { exam: Exam }) {
  const { copy, role, data, setData, catalog, go, setRole, me, toast, group, teacherName } = useCourse();
  const [intro, setIntro] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const test = catalog.test;
  const result = data.results.find((r) => r.id === onlineResultId(test.examId, me.id));
  const isStudent = role === "student";

  if (isStudent && data.attempt) return <TakeTest />;
  if (isStudent && intro && !result)
    return (
      <Card className={s.testIntro}>
        <span className={s.introIcon} aria-hidden="true">
          <FileCheck2 size={32} />
        </span>
        <span className={s.eyebrow}>{copy.test.beforeEyebrow}</span>
        <h1>{copy.test.beforeTitle}</h1>
        <p className={s.muted}>{fmt(copy.test.beforeText, { exam: test.name })}</p>
        <div className={s.facts} style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
          <div>
            <Clock size={19} aria-hidden="true" />
            <strong>{fmt(copy.test.minutesN, { n: test.durationMinutes })}</strong>
            <span>{copy.test.timeLimit}</span>
          </div>
          <div>
            <FileCheck2 size={19} aria-hidden="true" />
            <strong>{test.questions.length}</strong>
            <span>{copy.test.multipleChoice}</span>
          </div>
          <div>
            <CheckCircle2 size={19} aria-hidden="true" />
            <strong>{fmt(copy.common.points, { n: test.maximumScore })}</strong>
            <span>{fmt(copy.test.pointsEach, { n: test.pointsPerQuestion })}</span>
          </div>
        </div>
        <ul className={s.rules}>
          {copy.test.rules.map((rule) => (
            <li key={rule}>{fmt(rule, { count: test.questions.length, minutes: test.durationMinutes, points: test.pointsPerQuestion })}</li>
          ))}
        </ul>
        <div className={s.modalActions} style={{ justifyContent: "center" }}>
          <Btn onClick={() => setIntro(false)}>{copy.test.cancel}</Btn>
          <Btn
            primary
            onClick={() => {
              const now = Date.now();
              const attempt: Attempt = { startedAt: now, deadlineAt: now + test.durationMinutes * 60_000, current: 0, answers: {}, flags: [] };
              setData((d) => ({ ...d, attempt, exams: d.exams.map((e) => (e.id === test.examId ? { ...e, status: "inProgress" } : e)) }));
              if (window.scrollY > 0) window.scrollTo({ top: 0 });
            }}
          >
            {copy.test.start}
            <ArrowRight size={16} aria-hidden="true" />
          </Btn>
        </div>
      </Card>
    );

  const g = group(exam.groupId);
  const status: ExamStatus = result ? "completed" : exam.status;
  return (
    <>
      <BackLink label={copy.exams.allExams} onClick={() => go({ view: "exams" })} />
      <PageHead eyebrow={copy.test.eyebrow} title={test.name} description={`${copy.courses[g.course]} · ${g.level} · ${g.id}`} />
      <Card>
        <div className={s.cardBody}>
          <div className={s.progressHead} style={{ alignItems: "flex-start" }}>
            <div>
              <span className={s.eyebrow}>{copy.examTypes[exam.type]}</span>
              <h2 style={{ fontSize: 22, margin: "6px 0 4px" }}>{copy.test.readyTitle}</h2>
              <p className={s.muted}>{copy.test.readyText}</p>
            </div>
            <Badge tone={examTone(status)}>{copy.status.exam[status]}</Badge>
          </div>
          <div className={s.facts}>
            <div>
              <FileCheck2 size={19} aria-hidden="true" />
              <strong>{test.questions.length}</strong>
              <span>{copy.test.questions}</span>
            </div>
            <div>
              <Clock size={19} aria-hidden="true" />
              <strong>{fmt(copy.date.minutes, { n: test.durationMinutes })}</strong>
              <span>{copy.test.timeLimit}</span>
            </div>
            <div>
              <CheckCircle2 size={19} aria-hidden="true" />
              <strong>{test.maximumScore}</strong>
              <span>{copy.test.maxScore}</span>
            </div>
            <div>
              <ShieldCheck size={19} aria-hidden="true" />
              <strong>{test.passingScore}</strong>
              <span>{copy.test.passScore}</span>
            </div>
            <div>
              <Flag size={19} aria-hidden="true" />
              <strong>{copy.test.attemptValue}</strong>
              <span>{copy.test.attempt}</span>
            </div>
          </div>
          <div className={s.headActions}>
            {isStudent && !result && (
              <Btn primary onClick={() => setIntro(true)}>
                {copy.test.start}
                <ArrowRight size={16} aria-hidden="true" />
              </Btn>
            )}
            {result && (
              <Btn primary onClick={() => go({ view: "result", id: result.id })}>
                {copy.test.viewResult}
                <ArrowRight size={16} aria-hidden="true" />
              </Btn>
            )}
            {!isStudent && (
              <>
                <span className={s.muted}>{copy.test.staffNote}</span>
                <Btn
                  onClick={() => {
                    setRole("student");
                    go({ view: "exam", id: test.examId });
                  }}
                >
                  {copy.test.openAsStudent}
                  <ArrowRight size={15} aria-hidden="true" />
                </Btn>
              </>
            )}
            {isStudent && result && (
              <Btn onClick={() => setConfirmReset(true)}>
                <RotateCcw size={14} aria-hidden="true" />
                {copy.test.reset}
              </Btn>
            )}
          </div>
        </div>
      </Card>
      <div className={s.two} style={{ marginTop: 20 }}>
        <Card title={copy.exams.about}>
          <div className={s.cardBody}>
            <dl className={s.details}>
              <div>
                <dt>{copy.common.type}</dt>
                <dd>{copy.examTypes[exam.type]}</dd>
              </div>
              <div>
                <dt>{copy.common.course}</dt>
                <dd>{copy.courses[g.course]}</dd>
              </div>
              <div>
                <dt>{copy.common.level}</dt>
                <dd>{g.level}</dd>
              </div>
              <div>
                <dt>{copy.test.questions}</dt>
                <dd>
                  {test.questions.length} × {fmt(copy.common.points, { n: test.pointsPerQuestion })}
                </dd>
              </div>
              <div>
                <dt>{copy.common.date}</dt>
                <dd>
                  {formatDate(copy, exam.date)}, {exam.time}
                </dd>
              </div>
            </dl>
          </div>
        </Card>
        <Card title={copy.exams.assigned}>
          <div className={s.cardBody}>
            <span className={s.groupCode}>{g.id}</span>
            <p className={s.muted} style={{ margin: "10px 0 14px" }}>
              {copy.courses[g.course]} · {g.cefr} {g.level}
            </p>
            <Person n={1} name={teacherName(g.teacherId)} sub={copy.roleTitles.teacher} />
          </div>
        </Card>
      </div>
      <ResetExamDialog open={confirmReset} onClose={() => setConfirmReset(false)} onDone={() => toast(copy.test.toastReset)} />
    </>
  );
}

function ResetExamDialog({ open, onClose, onDone }: { open: boolean; onClose: () => void; onDone: () => void }) {
  const { copy, setData, catalog, me, go } = useCourse();
  return (
    <Modal open={open} onClose={onClose} title={copy.test.resetTitle} description={copy.test.resetText}>
      <div className={s.modalActions}>
        <Btn onClick={onClose}>{copy.shell.cancel}</Btn>
        <Btn
          primary
          onClick={() => {
            setData((d) => ({
              ...d,
              attempt: null,
              exams: d.exams.map((e) => (e.id === catalog.test.examId ? { ...e, status: "available" } : e)),
              results: d.results.filter((r) => r.id !== onlineResultId(catalog.test.examId, me.id)),
            }));
            onClose();
            onDone();
            go({ view: "exam", id: catalog.test.examId });
          }}
        >
          <RotateCcw size={15} aria-hidden="true" />
          {copy.test.reset}
        </Btn>
      </div>
    </Modal>
  );
}

const clock = (sec: number) => `${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`;

function TakeTest() {
  const { copy, data, setData, catalog, submitExam } = useCourseExam();
  const test = catalog.test;
  const attempt = data.attempt!;
  const [remaining, setRemaining] = useState(() => test.durationMinutes * 60);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, Math.ceil((attempt.deadlineAt - Date.now()) / 1000)));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [attempt.deadlineAt]);

  const q = test.questions[attempt.current];
  const answered = test.questions.filter((x) => attempt.answers[x.id]).length;
  const unanswered = test.questions.length - answered;
  const flagged = attempt.flags.includes(q.id);
  const update = (patch: Partial<Attempt>) => setData((d) => (d.attempt ? { ...d, attempt: { ...d.attempt, ...patch } } : d));
  const choose = (id: OptionId) => update({ answers: { ...attempt.answers, [q.id]: id } });
  const jump = (i: number) => update({ current: Math.max(0, Math.min(test.questions.length - 1, i)) });
  const toggleFlag = () => update({ flags: flagged ? attempt.flags.filter((f) => f !== q.id) : [...attempt.flags, q.id] });
  const pct = Math.round((answered / test.questions.length) * 100);
  const urgent = remaining < 5 * 60;
  const stateOf = (id: string, i: number) =>
    i === attempt.current ? copy.test.legendCurrent : attempt.answers[id] ? copy.test.legendAnswered : copy.test.legendUnanswered;

  return (
    <>
      <header className={s.testHead}>
        <div>
          <span className={s.eyebrow}>
            {copy.courses.general} · {copy.examTypes.unit}
          </span>
          <h1>{test.name}</h1>
        </div>
        <div className={s.testMeta}>
          <span>{fmt(copy.test.questionOf, { n: q.n, total: test.questions.length })}</span>
          <div className={clsx(s.timer, urgent && s.timerUrgent)} role="timer" aria-live="off">
            <Clock size={18} aria-hidden="true" />
            <div>
              <small>{copy.test.timeLeft}</small>
              <strong>{clock(remaining)}</strong>
            </div>
          </div>
          <Btn primary onClick={() => setConfirm(true)}>
            {copy.test.submit}
            <Send size={15} aria-hidden="true" />
          </Btn>
        </div>
      </header>
      <div className={s.testProgress}>
        <strong>{fmt(copy.test.answered, { n: answered, total: test.questions.length })}</strong>
        <span>{fmt(copy.test.percentDone, { n: pct })}</span>
        <Progress value={pct} />
      </div>
      <div className={s.testLayout}>
        <article className={clsx(s.card, s.questionCard)}>
          <div className={s.questionMeta}>
            <span>{copy.skills[q.category]}</span>
            <span>{fmt(copy.test.questionOf, { n: q.n, total: test.questions.length })}</span>
            <strong>{fmt(copy.common.points, { n: test.pointsPerQuestion })}</strong>
            <button type="button" className={s.flagBtn} aria-pressed={flagged} onClick={toggleFlag}>
              <Flag size={14} aria-hidden="true" />
              {flagged ? copy.test.unflag : copy.test.flag}
            </button>
          </div>
          {q.passage && (
            <section className={s.passage} aria-label={copy.test.passage}>
              <span className={s.eyebrow}>{copy.test.passage}</span>
              <h3>{test.passage.title}</h3>
              <p>{test.passage.text}</p>
            </section>
          )}
          <h2 className={s.questionText} id="cp-question">
            {q.text}
          </h2>
          <p className={s.muted}>{copy.test.chooseBest}</p>
          <div className={s.options} role="radiogroup" aria-labelledby="cp-question">
            {q.options.map((o) => {
              const on = attempt.answers[q.id] === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} className={s.option} onClick={() => choose(o.id)}>
                  <span>{o.id}</span>
                  {o.text}
                  <i aria-hidden="true">{on && <Check size={12} />}</i>
                </button>
              );
            })}
          </div>
          <footer className={s.questionFoot}>
            <Btn disabled={attempt.current === 0} onClick={() => jump(attempt.current - 1)}>
              <ArrowLeft size={16} aria-hidden="true" />
              {copy.test.prev}
            </Btn>
            <span>
              <CheckCircle2 size={14} aria-hidden="true" />
              {copy.test.savedNote}
            </span>
            {attempt.current === test.questions.length - 1 ? (
              <Btn primary onClick={() => setConfirm(true)}>
                {copy.test.submit}
                <Send size={15} aria-hidden="true" />
              </Btn>
            ) : (
              <Btn primary onClick={() => jump(attempt.current + 1)}>
                {copy.test.next}
                <ArrowRight size={16} aria-hidden="true" />
              </Btn>
            )}
          </footer>
        </article>
        <aside className={clsx(s.card, s.navigator)} aria-label={copy.test.navigator}>
          <h2>{copy.test.navigator}</h2>
          <p>{copy.test.navigatorHint}</p>
          <div className={s.navGrid}>
            {test.questions.map((x, i) => (
              <button
                key={x.id}
                type="button"
                className={clsx(attempt.answers[x.id] && s.answered, i === attempt.current && s.current, attempt.flags.includes(x.id) && s.flagged)}
                aria-current={i === attempt.current ? "step" : undefined}
                aria-label={fmt(copy.test.navLabel, { n: x.n, state: `${stateOf(x.id, i)}${attempt.flags.includes(x.id) ? `, ${copy.test.legendFlagged}` : ""}` })}
                onClick={() => jump(i)}
              >
                {x.n}
              </button>
            ))}
          </div>
          <div className={s.legend}>
            <span>
              <i className={s.current} aria-hidden="true" />
              {copy.test.legendCurrent}
            </span>
            <span>
              <i className={s.answered} aria-hidden="true" />
              {copy.test.legendAnswered}
            </span>
            <span>
              <i className={s.flagged} aria-hidden="true" />
              {copy.test.legendFlagged}
            </span>
            <span>
              <i aria-hidden="true" />
              {copy.test.legendUnanswered}
            </span>
          </div>
          <div className={s.navSummary}>
            <strong>
              {answered} {copy.test.confirmAnswered}
            </strong>
            <span>
              {unanswered} {copy.test.confirmUnanswered} · {attempt.flags.length} {copy.test.confirmFlagged}
            </span>
          </div>
          <Btn primary full onClick={() => setConfirm(true)}>
            {copy.test.submit}
            <Send size={15} aria-hidden="true" />
          </Btn>
        </aside>
      </div>
      <Modal open={confirm} onClose={() => setConfirm(false)} title={copy.test.confirmTitle} description={copy.test.confirmText}>
        <div className={s.confirmGrid}>
          <div>
            <strong>{answered}</strong>
            <span>{copy.test.confirmAnswered}</span>
          </div>
          <div>
            <strong>{unanswered}</strong>
            <span>{copy.test.confirmUnanswered}</span>
          </div>
          <div>
            <strong>{attempt.flags.length}</strong>
            <span>{copy.test.confirmFlagged}</span>
          </div>
        </div>
        {unanswered > 0 && (
          <div className={clsx(s.callout, s.calloutWarn)}>
            <AlertCircle size={17} aria-hidden="true" />
            {unanswered} {copy.test.confirmUnanswered}
          </div>
        )}
        <div className={s.modalActions}>
          <Btn onClick={() => setConfirm(false)}>{copy.test.continue}</Btn>
          <Btn
            primary
            onClick={() => {
              setConfirm(false);
              submitExam(false);
            }}
          >
            {copy.test.confirm}
            <Send size={15} aria-hidden="true" />
          </Btn>
        </div>
      </Modal>
    </>
  );
}

/** Exam submission shared by the take screen and the background deadline watcher. */
export function useCourseExam() {
  const ctx = useCourse();
  const { data, setData, catalog, me, go, toast, copy } = ctx;
  const submitExam = (auto: boolean) => {
    if (!data.attempt) return;
    const graded = gradeAttempt(data, catalog.test, me.id, me.n, auto, Date.now());
    if (!graded) return;
    setData(graded.next);
    toast(auto ? copy.test.toastAuto : copy.test.toastSubmitted);
    go({ view: "result", id: graded.result.id });
  };
  return { ...ctx, submitExam };
}

export function OnlineResult({ result }: { result: ExamResult }) {
  const { copy, role, catalog, go, studentName, toast } = useCourse();
  const [confirmReset, setConfirmReset] = useState(false);
  const test = catalog.test;
  const o = result.online!;
  const passed = result.score >= test.passingScore;
  return (
    <>
      <PageHead
        eyebrow={copy.test.resultEyebrow}
        title={copy.test.resultTitle}
        description={role === "student" ? test.name : `${studentName(result.studentId)} · ${test.name}`}
        actions={
          <>
            <Btn onClick={() => go({ view: "exams" })}>
              <ArrowLeft size={15} aria-hidden="true" />
              {copy.test.backToExams}
            </Btn>
            <Btn primary onClick={() => go({ view: "results" })}>
              {copy.test.allResults}
              <ArrowRight size={15} aria-hidden="true" />
            </Btn>
          </>
        }
      />
      {o.auto && (
        <div className={clsx(s.callout, s.calloutWarn)} style={{ marginTop: 0, marginBottom: 18 }}>
          <Clock size={17} aria-hidden="true" />
          {copy.test.timeUp}
        </div>
      )}
      <section className={clsx(s.card, s.resultHero)}>
        <ScoreRing percent={result.score} value={`${result.score}%`} sub={`${result.score} / ${test.maximumScore}`} color={passed ? "#1d7f5c" : "#b4513f"} />
        <div className={s.resultCopy}>
          <span className={clsx(s.statusTag, !passed && s.statusTagFail)}>{passed ? copy.test.passed : copy.test.failed}</span>
          <h2>{passed ? copy.test.passedTitle : copy.test.failedTitle}</h2>
          <p>{fmt(copy.test.resultText, { exam: test.name })}</p>
          <span className={s.timeUsed}>
            <Clock size={14} aria-hidden="true" />
            {fmt(copy.test.timeUsed, { m: Math.floor(o.elapsed / 60), s: o.elapsed % 60 })}
          </span>
        </div>
        {role === "student" && (
          <Btn small onClick={() => setConfirmReset(true)}>
            <RotateCcw size={14} aria-hidden="true" />
            {copy.test.reset}
          </Btn>
        )}
      </section>
      <div className={s.stats}>
        <Stat accent label={copy.test.correct} value={o.correct} sub={fmt(copy.common.points, { n: o.correct * test.pointsPerQuestion })} icon={<CheckCircle2 size={16} />} />
        <Stat label={copy.test.incorrect} value={o.incorrect} sub={copy.test.zeroPoints} icon={<AlertCircle size={16} />} />
        <Stat label={copy.test.unanswered} value={o.unanswered} sub={copy.test.zeroPoints} icon={<FileCheck2 size={16} />} />
        <Stat label={copy.test.finalScore} value={`${result.score}%`} sub={fmt(copy.test.passingN, { n: test.passingScore })} icon={<ShieldCheck size={16} />} />
      </div>
      <div className={s.gridLower}>
        <Card title={copy.test.review} subtitle={copy.test.reviewSub}>
          <div className={s.reviewList} style={{ marginTop: 12 }}>
            {test.questions.map((q) => {
              const answer = o.answers[q.id];
              const state = !answer ? "skip" : answer === q.correct ? "ok" : "bad";
              const text = (id?: OptionId) => {
                const opt = q.options.find((x) => x.id === id);
                return opt ? `${opt.id}. ${opt.text}` : copy.test.notAnswered;
              };
              return (
                <article key={q.id} className={clsx(s.reviewItem, state === "bad" && s.reviewBad, state === "skip" && s.reviewSkip)}>
                  <span className={s.reviewNo}>{q.n}</span>
                  <div className={s.reviewBody}>
                    <div className={s.reviewHead}>
                      <span>{copy.skills[q.category]}</span>
                      <Badge tone={state === "ok" ? "green" : state === "bad" ? "red" : "neutral"}>
                        {state === "ok" ? copy.test.correct : state === "bad" ? copy.test.incorrect : copy.test.unanswered} · {state === "ok" ? test.pointsPerQuestion : 0}/{test.pointsPerQuestion}
                      </Badge>
                    </div>
                    <h3>{q.text}</h3>
                    <dl className={s.reviewAnswers}>
                      <div>
                        <dt>{copy.test.yourAnswer}</dt>
                        <dd>{text(answer)}</dd>
                      </div>
                      <div>
                        <dt>{copy.test.correctAnswer}</dt>
                        <dd>{text(q.correct)}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </Card>
        <Card title={copy.test.byCategory} subtitle={copy.test.byCategorySub} className={s.stickyCard}>
          <BarList
            label={copy.test.byCategory}
            max={100}
            rows={(Object.keys(o.categories) as QuestionCategory[]).map((k) => ({ label: copy.skills[k], value: o.categories[k] ?? 0, display: `${o.categories[k] ?? 0}%` }))}
          />
        </Card>
      </div>
      <ResetExamDialog open={confirmReset} onClose={() => setConfirmReset(false)} onDone={() => toast(copy.test.toastReset)} />
    </>
  );
}

