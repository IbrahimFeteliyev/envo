"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import clsx from "clsx";
import { ArrowRight, CalendarDays, Clock, FileText, Paperclip, Plus, Save, Send, Upload, X } from "lucide-react";
import s from "../course.module.css";
import { addDays, fmt, formatDate } from "../lib";
import type { Assignment, Submission } from "../model";
import { useCourse } from "../store";
import type { Tone } from "../ui";
import { BackLink, Badge, Btn, Card, DataTable, Empty, Modal, PageHead, Person, SearchBox, Tabs } from "../ui";

type HomeworkStatus = "pending" | "submitted" | "reviewed";
const tone: Record<HomeworkStatus | "published", Tone> = { pending: "amber", submitted: "blue", reviewed: "green", published: "green" };

export function AssignmentsList() {
  const { copy, role, data, setData, catalog, go, group, visibleGroupIds, me, students, toast, addNotice } = useCourse();
  const isStudent = role === "student";
  const a = copy.assignments;
  const [tab, setTab] = useState<"all" | HomeworkStatus | "awaiting">("all");
  const [search, setSearch] = useState("");
  const [create, setCreate] = useState(false);
  const statusOf = (id: string): HomeworkStatus => data.submissions.find((x) => x.assignmentId === id && x.studentId === me.id)?.status ?? "pending";
  const awaiting = (id: string) => data.submissions.some((x) => x.assignmentId === id && x.status === "submitted");
  const visible = data.assignments.filter((x) => visibleGroupIds.includes(x.groupId));
  const rows = visible.filter(
    (x) =>
      x.title.toLowerCase().includes(search.toLowerCase()) &&
      (tab === "all" || (isStudent ? statusOf(x.id) === tab : tab === "awaiting" ? awaiting(x.id) : true)),
  );
  const tabs = isStudent
    ? (["all", "pending", "submitted", "reviewed"] as const).map((id) => ({ id, label: a.tabs[id], count: id === "all" ? visible.length : visible.filter((x) => statusOf(x.id) === id).length }))
    : (["all", "awaiting"] as const).map((id) => ({ id, label: a.tabs[id], count: id === "all" ? visible.length : visible.filter((x) => awaiting(x.id)).length }));

  return (
    <>
      <PageHead
        title={a.title}
        description={isStudent ? a.descriptionStudent : a.description}
        actions={
          !isStudent && (
            <Btn primary onClick={() => setCreate(true)}>
              <Plus size={16} aria-hidden="true" />
              {a.create}
            </Btn>
          )
        }
      />
      <Tabs label={a.title} tabs={tabs} value={tab} onChange={setTab} />
      <div className={clsx(s.filters, s.filtersBare)}>
        <SearchBox value={search} onChange={setSearch} placeholder={a.search} />
      </div>
      {rows.length ? (
        <div className={s.cardGrid}>
          {rows.map((x) => {
            const st = isStudent ? statusOf(x.id) : null;
            const subs = data.submissions.filter((y) => y.assignmentId === x.id);
            const total = students.filter((y) => y.groupId === x.groupId).length;
            return (
              <button key={x.id} type="button" className={clsx(s.card, s.tile)} onClick={() => go({ view: "assignment", id: x.id })}>
                <span className={s.tileTop}>
                  <span className={s.softIcon} aria-hidden="true">
                    <FileText size={19} />
                  </span>
                  {st ? (
                    <Badge tone={tone[st]}>{copy.status.homework[st]}</Badge>
                  ) : awaiting(x.id) ? (
                    <Badge tone="amber">{a.tabs.awaiting}</Badge>
                  ) : (
                    <Badge tone="green">{copy.status.homework.published}</Badge>
                  )}
                </span>
                <span className={s.eyebrow}>
                  {x.groupId} · {group(x.groupId).level}
                </span>
                <h2>{x.title}</h2>
                <p className={s.clamp}>{x.description}</p>
                <span className={s.tileMeta}>
                  <span>
                    <CalendarDays size={13} aria-hidden="true" />
                    {fmt(a.due, { date: formatDate(copy, x.due, "short") })}
                  </span>
                  <span>{fmt(copy.common.points, { n: x.max })}</span>
                </span>
                <span className={s.tileFoot}>
                  <span>{st ? (st === "pending" ? a.cardPending : st === "submitted" ? a.cardSubmitted : a.cardReviewed) : fmt(a.cardStaff, { n: subs.length, total })}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <Card>
          <Empty title={a.empty} text={a.emptyText} />
        </Card>
      )}
      {!isStudent && (
        <CreateAssignment
          open={create}
          onClose={() => setCreate(false)}
          groups={visibleGroupIds}
          today={catalog.today}
          onCreate={(item) => {
            setData((d) => ({ ...d, assignments: [item, ...d.assignments] }));
            if (item.groupId === me.groupId) addNotice({ role: "student", kind: "newHomework", params: { title: item.title, due: item.due }, target: { view: "assignment", id: item.id } });
            setCreate(false);
            setTab("all");
            toast(a.toastCreated);
          }}
        />
      )}
    </>
  );
}

function CreateAssignment({ open, onClose, groups, today, onCreate }: { open: boolean; onClose: () => void; groups: string[]; today: string; onCreate: (a: Assignment) => void }) {
  const { copy } = useCourse();
  const a = copy.assignments;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [groupId, setGroupId] = useState(groups[0]);
  const [due, setDue] = useState(addDays(today, 7));
  const [max, setMax] = useState("100");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onCreate({ id: `a-${Date.now()}`, title: title.trim(), description: description.trim(), groupId, due, max: Math.max(1, Math.min(100, Number(max) || 100)) });
    setTitle("");
    setDescription("");
  };
  return (
    <Modal open={open} onClose={onClose} title={a.createTitle} description={a.createText}>
      <form className={s.form} onSubmit={submit}>
        <label className={s.field}>
          {a.fieldTitle}
          <input className={s.input} required maxLength={90} value={title} placeholder={a.fieldTitlePh} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className={s.field}>
          {a.fieldDescription}
          <textarea className={s.input} required rows={4} value={description} placeholder={a.fieldDescriptionPh} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <div className={s.formRow}>
          <label className={s.field}>
            {a.fieldGroup}
            <select className={s.select} value={groupId} onChange={(e) => setGroupId(e.target.value)}>
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label className={s.field}>
            {a.fieldDue}
            <input className={s.input} type="date" required min={today} value={due} onChange={(e) => setDue(e.target.value)} />
          </label>
        </div>
        <label className={s.field}>
          {a.fieldMax}
          <input className={s.input} type="number" min={1} max={100} required value={max} onChange={(e) => setMax(e.target.value)} />
        </label>
        <div className={s.modalActions}>
          <Btn onClick={onClose}>{copy.shell.cancel}</Btn>
          <button type="submit" className={clsx(s.btn, s.btnPrimary)}>
            {a.publish}
            <Send size={15} aria-hidden="true" />
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function AssignmentDetail({ id }: { id?: string }) {
  const { copy, role, data, go, group, visibleGroupIds, me } = useCourse();
  const a = copy.assignments;
  const item = data.assignments.find((x) => x.id === id);
  if (!item || !visibleGroupIds.includes(item.groupId)) return <Empty title={copy.common.unavailable} />;
  const g = group(item.groupId);
  const mine = data.submissions.find((x) => x.assignmentId === item.id && x.studentId === me.id);
  const isStudent = role === "student";
  return (
    <>
      <BackLink label={a.title} onClick={() => go({ view: "assignments" })} />
      <PageHead eyebrow={fmt(a.eyebrow, { group: item.groupId })} title={item.title} description={`${copy.courses[g.course]} · ${g.level}`} />
      <div className={s.two}>
        <Card title={a.task}>
          <div className={s.cardBody}>
            <Badge tone={isStudent ? tone[mine?.status ?? "pending"] : "green"}>{isStudent ? copy.status.homework[mine?.status ?? "pending"] : copy.status.homework.published}</Badge>
            <p className={s.mt}>{item.description}</p>
            <dl className={clsx(s.details, s.mt)}>
              <div>
                <dt>{a.dueDate}</dt>
                <dd>{formatDate(copy, item.due)}</dd>
              </div>
              <div>
                <dt>{a.maxScore}</dt>
                <dd>{fmt(copy.common.points, { n: item.max })}</dd>
              </div>
              <div>
                <dt>{copy.common.group}</dt>
                <dd>
                  {g.id} · {g.level}
                </dd>
              </div>
            </dl>
          </div>
        </Card>
        {isStudent ? <StudentSubmission key={item.id} item={item} mine={mine} /> : <SubmissionOverview item={item} />}
      </div>
      {!isStudent && <SubmissionTable item={item} />}
    </>
  );
}

function StudentSubmission({ item, mine }: { item: Assignment; mine?: Submission }) {
  const { copy, catalog, setData, me, toast, group, teacherName, addNotice } = useCourse();
  const a = copy.assignments;
  const [text, setText] = useState("");
  const [file, setFile] = useState("");
  if (mine)
    return (
      <Card title={a.yourSubmission} subtitle={a.yourSubmissionSub}>
        <div className={s.cardBody}>
          <div className={s.submissionText}>{mine.text || a.fileOnly}</div>
          {mine.fileName && (
            <div className={s.mt}>
              <span className={s.fileChip}>
                <Paperclip size={15} aria-hidden="true" />
                {mine.fileName}
                <small>{a.mockFile}</small>
              </span>
            </div>
          )}
          <p className={clsx(s.muted, s.mt)}>{fmt(a.submittedOn, { date: formatDate(copy, mine.date) })}</p>
          {mine.status === "reviewed" ? (
            <div className={s.feedbackBox}>
              <div className={s.progressHead} style={{ marginBottom: 0 }}>
                <h3>{copy.results.feedback}</h3>
                <strong>
                  {mine.score} / {item.max}
                </strong>
              </div>
              <p>{mine.feedback}</p>
              <small>{teacherName(group(item.groupId).teacherId)}</small>
            </div>
          ) : (
            <div className={s.callout}>
              <Clock size={17} aria-hidden="true" />
              {a.waiting}
            </div>
          )}
        </div>
      </Card>
    );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !file) {
      toast(a.toastEmpty);
      return;
    }
    setData((d) => ({
      ...d,
      submissions: [...d.submissions.filter((x) => !(x.assignmentId === item.id && x.studentId === me.id)), { assignmentId: item.id, studentId: me.id, text: text.trim(), fileName: file || undefined, date: catalog.today, status: "submitted" }],
    }));
    addNotice({ role: "teacher", kind: "newSubmission", params: { title: item.title, student: me.n }, target: { view: "assignment", id: item.id } });
    toast(a.toastSubmitted);
  };

  return (
    <Card title={a.makeItYours} subtitle={a.makeItYoursSub}>
      <form className={clsx(s.cardBody, s.form)} onSubmit={submit}>
        <label className={s.field}>
          {a.responseLabel}
          <textarea className={s.input} rows={7} value={text} placeholder={a.responsePh} onChange={(e) => setText(e.target.value)} />
        </label>
        {file ? (
          <div>
            <span className={s.fileChip}>
              <Paperclip size={15} aria-hidden="true" />
              {file}
              <small>{a.mockFile}</small>
              <button type="button" onClick={() => setFile("")} aria-label={a.removeFile}>
                <X size={14} aria-hidden="true" />
              </button>
            </span>
          </div>
        ) : (
          <>
            <label className={s.upload}>
              <Upload size={22} aria-hidden="true" />
              <strong>{a.fileLabel}</strong>
              <span>{a.fileHint}</span>
              <input type="file" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
            </label>
            <div>
              <button type="button" className={s.textLink} onClick={() => setFile(`${item.title.split(" · ").pop()!.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.docx`)}>
                <Paperclip size={14} aria-hidden="true" />
                {a.sampleFile}
              </button>
            </div>
          </>
        )}
        <div>
          <button type="submit" className={clsx(s.btn, s.btnPrimary)}>
            {a.submit}
            <Send size={15} aria-hidden="true" />
          </button>
        </div>
      </form>
    </Card>
  );
}

function SubmissionOverview({ item }: { item: Assignment }) {
  const { copy, data, students } = useCourse();
  const a = copy.assignments;
  const subs = data.submissions.filter((x) => x.assignmentId === item.id);
  const total = students.filter((x) => x.groupId === item.groupId).length;
  return (
    <Card title={a.overview}>
      <div className={s.cardBody}>
        <div className={s.bigCount}>
          <strong>
            {subs.length}/{total}
          </strong>
          <span className={s.muted}>{fmt(a.overviewCount, { n: subs.length, total })}</span>
        </div>
        <p className={clsx(s.muted, s.mt)}>{fmt(a.overviewMeta, { a: subs.filter((x) => x.status === "submitted").length, b: subs.filter((x) => x.status === "reviewed").length })}</p>
      </div>
    </Card>
  );
}

function SubmissionTable({ item }: { item: Assignment }) {
  const { copy, data, setData, students, studentName, toast, catalog, addNotice } = useCourse();
  const a = copy.assignments;
  const subs = data.submissions.filter((x) => x.assignmentId === item.id);
  const [reviewing, setReviewing] = useState<Submission | null>(null);
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const openReview = (x: Submission) => {
    setReviewing(x);
    setScore(x.score?.toString() ?? "");
    setFeedback(x.feedback ?? "");
  };
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewing || score === "" || !feedback.trim()) return;
    const value = Math.max(0, Math.min(item.max, Number(score)));
    setData((d) => ({
      ...d,
      submissions: d.submissions.map((x) => (x.assignmentId === item.id && x.studentId === reviewing.studentId ? { ...x, score: value, feedback: feedback.trim(), status: "reviewed" } : x)),
    }));
    if (reviewing.studentId === catalog.me.student) addNotice({ role: "student", kind: "homeworkReviewed", params: { title: item.title }, target: { view: "assignment", id: item.id } });
    setReviewing(null);
    toast(a.toastReviewed);
  };
  return (
    <Card title={a.submissions} subtitle={a.submissionsSub}>
      <div style={{ marginTop: 14 }}>
        {subs.length ? (
          <DataTable
            label={a.submissions}
            rows={subs}
            rowKey={(x) => x.studentId}
            onOpen={openReview}
            columns={[
              { label: copy.common.student, render: (x) => <Person n={students.find((y) => y.id === x.studentId)?.n ?? 0} name={studentName(x.studentId)} size="sm" /> },
              { label: a.submitted, render: (x) => formatDate(copy, x.date) },
              { label: copy.common.score, render: (x) => (x.score === undefined ? "—" : `${x.score} / ${item.max}`) },
              { label: copy.common.status, render: (x) => <Badge tone={tone[x.status]}>{copy.status.homework[x.status]}</Badge> },
              {
                label: copy.common.action,
                render: () => (
                  <span className={s.textLink}>
                    {a.open}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                ),
              },
            ]}
          />
        ) : (
          <Empty title={a.noSubmissions} />
        )}
      </div>
      <Modal open={!!reviewing} onClose={() => setReviewing(null)} title={a.reviewTitle} description={reviewing ? `${studentName(reviewing.studentId)} · ${item.title}` : undefined}>
        {reviewing && (
          <form className={s.form} onSubmit={save}>
            <div className={s.submissionText}>{reviewing.text || a.noText}</div>
            {reviewing.fileName && (
              <div>
                <span className={s.fileChip}>
                  <Paperclip size={15} aria-hidden="true" />
                  {reviewing.fileName}
                  <small>{a.mockFile}</small>
                </span>
              </div>
            )}
            <label className={s.field}>
              {fmt(a.scoreOf, { max: item.max })}
              <input className={s.input} type="number" min={0} max={item.max} step={item.max === 9 ? 0.5 : 1} required value={score} onChange={(e) => setScore(e.target.value)} />
            </label>
            <label className={s.field}>
              {a.feedback}
              <textarea className={s.input} rows={4} required value={feedback} placeholder={a.feedbackPh} onChange={(e) => setFeedback(e.target.value)} />
            </label>
            <div className={s.modalActions} style={{ marginTop: 4 }}>
              <Btn onClick={() => setReviewing(null)}>{copy.shell.cancel}</Btn>
              <button type="submit" className={clsx(s.btn, s.btnPrimary)}>
                <Save size={16} aria-hidden="true" />
                {a.saveReview}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </Card>
  );
}
