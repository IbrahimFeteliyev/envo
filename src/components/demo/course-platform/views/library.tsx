"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Bell, BookOpen, Check, Download, FileText, Film, Headphones, Pause, Play } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import s from "../course.module.css";
import { fmt, formatDate, noticeText, timeAgo } from "../lib";
import type { Material, MaterialType } from "../model";
import { useCourse } from "../store";
import { Badge, Btn, Card, Empty, Modal, PageHead, SearchBox, Select, Tabs } from "../ui";

const typeIcon: Record<MaterialType, LucideIcon> = { pdf: FileText, worksheet: FileText, audio: Headphones, video: Film, vocabulary: BookOpen };
const typeClass: Partial<Record<MaterialType, string>> = { audio: "mtAudio", video: "mtVideo", vocabulary: "mtVocabulary", worksheet: "mtWorksheet" };

export function Materials() {
  const { copy, catalog, group, visibleGroupIds } = useCourse();
  const m = copy.materials;
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [opened, setOpened] = useState<Material | null>(null);
  const rows = catalog.materials.filter((x) => visibleGroupIds.includes(x.groupId) && x.title.toLowerCase().includes(search.toLowerCase()) && (!type || x.type === type));
  return (
    <>
      <PageHead title={m.title} description={m.description} />
      <div className={clsx(s.filters, s.filtersBare)}>
        <SearchBox value={search} onChange={setSearch} placeholder={m.search} />
        <Select label={copy.common.type} value={type} onChange={setType} options={[{ value: "", label: copy.common.allTypes }, ...Object.entries(copy.materialTypes).map(([value, label]) => ({ value, label }))]} />
      </div>
      {rows.length ? (
        <div className={s.cardGrid}>
          {rows.map((x) => {
            const Icon = typeIcon[x.type];
            const g = group(x.groupId);
            const cls = typeClass[x.type];
            return (
              <button key={x.id} type="button" className={clsx(s.card, s.tile)} onClick={() => setOpened(x)}>
                <span className={clsx(s.materialIcon, cls && s[cls])}>
                  <Icon size={26} aria-hidden="true" />
                  {copy.materialTypes[x.type]}
                </span>
                <span className={s.eyebrow}>
                  {x.groupId} · {g.level}
                </span>
                <h2>{x.title}</h2>
                <p>{copy.courses[g.course]}</p>
                <span className={s.tileFoot}>
                  <span>{fmt(m.added, { date: formatDate(copy, x.date, "short") })}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <Card>
          <Empty title={copy.common.noResults} text={copy.common.noResultsText} />
        </Card>
      )}
      <MaterialDialog material={opened} onClose={() => setOpened(null)} />
    </>
  );
}

function MaterialDialog({ material, onClose }: { material: Material | null; onClose: () => void }) {
  const { copy, group, toast } = useCourse();
  const m = copy.materials;
  const download = () => {
    if (!material) return;
    // A local text file built in the browser: nothing is fetched or uploaded.
    const blob = new Blob([`${material.title}\n${m.fileHeader}\n\n${material.body}\n`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${material.title.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}-demo.txt`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    toast(m.toastDownloaded);
  };
  const g = material ? group(material.groupId) : null;
  return (
    <Modal
      open={!!material}
      onClose={onClose}
      title={material?.title ?? m.title}
      description={material && g ? `${copy.materialTypes[material.type]} · ${copy.courses[g.course]} · ${g.level}` : undefined}
    >
      {material && (
        <>
          {material.type === "audio" ? (
            <MockAudio key={material.id} transcript={material.body} />
          ) : (
            <div className={s.preview}>
              <span className={s.eyebrow} style={{ marginBottom: 8 }}>
                {m.previewEyebrow}
              </span>
              {material.body}
            </div>
          )}
          {material.type === "video" && (
            <div className={s.callout}>
              <Film size={17} aria-hidden="true" />
              {m.videoNote}
            </div>
          )}
          <div className={s.modalActions}>
            <Btn onClick={onClose}>{copy.shell.close}</Btn>
            <Btn primary onClick={download}>
              <Download size={16} aria-hidden="true" />
              {m.download}
            </Btn>
          </div>
        </>
      )}
    </Modal>
  );
}

function MockAudio({ transcript }: { transcript: string }) {
  const { copy } = useCourse();
  const m = copy.materials;
  const [playing, setPlaying] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPlaying(false), 8000);
    return () => window.clearTimeout(timer);
  }, [playing]);
  return (
    <div className={s.audio}>
      <div className={s.audioRow}>
        <button type="button" aria-label={playing ? m.pause : m.play} aria-pressed={playing} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
        <div className={clsx(s.wave, playing && s.wavePlaying)} aria-hidden="true">
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} style={{ height: 8 + ((i * 13) % 23), animationDelay: `${i * 0.03}s` }} />
          ))}
        </div>
        <span>{playing ? m.playing : "00:00 / 00:28"}</span>
      </div>
      <div className={s.audioFoot}>
        <span>{m.audioNote}</span>
        <button type="button" className={s.textLink} aria-expanded={show} onClick={() => setShow(!show)}>
          {show ? m.hideTranscript : m.showTranscript}
        </button>
      </div>
      {show && (
        <p className={s.preview} style={{ marginTop: 12 }}>
          {transcript}
        </p>
      )}
    </div>
  );
}

export function Notifications() {
  const { copy, role, data, setData, go } = useCourse();
  const n = copy.notifications;
  const [tab, setTab] = useState<"all" | "unread">("all");
  const mine = data.notices.filter((x) => x.role === role);
  const list = mine.filter((x) => tab === "all" || !x.read);
  const setRead = (id: string, read: boolean) => setData((d) => ({ ...d, notices: d.notices.map((x) => (x.id === id ? { ...x, read } : x)) }));
  return (
    <>
      <PageHead
        title={n.title}
        description={n.description}
        actions={
          <Btn disabled={!mine.some((x) => !x.read)} onClick={() => setData((d) => ({ ...d, notices: d.notices.map((x) => (x.role === role ? { ...x, read: true } : x)) }))}>
            <Check size={16} aria-hidden="true" />
            {n.markAll}
          </Btn>
        }
      />
      <Tabs
        label={n.title}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "all", label: n.all, count: mine.length },
          { id: "unread", label: n.unread, count: mine.filter((x) => !x.read).length },
        ]}
      />
      <Card>
        {list.length ? (
          list.map((x) => {
            const text = noticeText(copy, x);
            return (
              <div key={x.id} className={clsx(s.noticeItem, !x.read && s.unread)}>
                <span className={s.softIcon} aria-hidden="true">
                  <Bell size={18} />
                </span>
                <button
                  type="button"
                  className={s.noticeBody}
                  onClick={() => {
                    setRead(x.id, true);
                    go(x.target);
                  }}
                >
                  <strong>
                    {text.title}
                    {!x.read && <Badge tone="green">{n.unread}</Badge>}
                  </strong>
                  <p>{text.body}</p>
                  <small>{timeAgo(copy, x.ago)}</small>
                </button>
                <Btn small onClick={() => setRead(x.id, !x.read)}>
                  {x.read ? n.markUnread : n.markRead}
                </Btn>
              </div>
            );
          })
        ) : (
          <Empty title={n.empty} text={n.emptyText} icon={<Check size={28} aria-hidden="true" />} />
        )}
      </Card>
    </>
  );
}
