"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  NotebookPen,
  Repeat,
  RotateCcw,
  UserRound,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import s from "./course.module.css";
import { fmt, navParent, noticeText, timeAgo } from "./lib";
import type { Role, ViewId } from "./model";
import { useCourse } from "./store";
import { Avatar, Btn, Modal } from "./ui";

export interface ShellLabels {
  badge: string;
  request: string;
  disclaimer: string;
}

const icons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  schedule: CalendarDays,
  attendance: ClipboardCheck,
  exams: FileCheck2,
  results: ChartNoAxesCombined,
  assignments: NotebookPen,
  students: Users,
  groups: Layers,
  teachers: GraduationCap,
  materials: FolderOpen,
  notifications: Bell,
  profile: UserRound,
};

const navByRole: Record<Role, ViewId[]> = {
  student: ["dashboard", "schedule", "exams", "results", "assignments", "attendance", "materials", "notifications", "profile"],
  teacher: ["dashboard", "schedule", "attendance", "groups", "students", "exams", "results", "assignments", "materials", "notifications"],
  manager: ["dashboard", "students", "teachers", "groups", "schedule", "attendance", "exams", "results", "assignments", "materials", "notifications"],
};

export const roleIcons: Record<Role, LucideIcon> = { student: GraduationCap, teacher: BookOpen, manager: Building2 };

/** Count shown next to "Assignments" and "Notifications". */
function useCounts() {
  const { role, data, catalog, visibleGroupIds } = useCourse();
  const assignments =
    role === "student"
      ? data.assignments.filter((a) => visibleGroupIds.includes(a.groupId) && !data.submissions.some((x) => x.assignmentId === a.id && x.studentId === catalog.me.student)).length
      : data.submissions.filter((x) => x.status === "submitted" && visibleGroupIds.includes(data.assignments.find((a) => a.id === x.assignmentId)?.groupId ?? "")).length;
  const unread = data.notices.filter((n) => n.role === role && !n.read).length;
  return { assignments, unread };
}

export function Brand({ badge }: { badge: string }) {
  const { copy } = useCourse();
  return (
    <span className={s.brand}>
      <span className={s.brandMark} aria-hidden="true">
        <GraduationCap size={19} />
      </span>
      <span className={s.brandName}>{copy.brand}</span>
      <span className={s.badgePill}>{badge}</span>
    </span>
  );
}

export function RoleSwitch({ id, onPick }: { id: string; onPick?: () => void }) {
  const { copy, role, setRole } = useCourse();
  return (
    <div className={s.segmented} role="group" aria-labelledby={id}>
      {(["student", "teacher", "manager"] as Role[]).map((r) => {
        const Icon = roleIcons[r];
        return (
          <button
            key={r}
            type="button"
            aria-pressed={role === r}
            onClick={() => {
              if (role !== r) setRole(r);
              onPick?.();
            }}
          >
            <Icon size={14} aria-hidden="true" />
            {copy.rolesShort[r]}
          </button>
        );
      })}
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { copy, role, route, go } = useCourse();
  const counts = useCounts();
  const active = navParent[route.view] ?? route.view;
  return (
    <nav className={s.nav} aria-label={copy.workspace}>
      {navByRole[role].map((view) => {
        const Icon = icons[view];
        const count = view === "assignments" ? counts.assignments : view === "notifications" ? counts.unread : 0;
        return (
          <button
            key={view}
            type="button"
            className={s.navItem}
            aria-current={active === view ? "page" : undefined}
            onClick={() => {
              go({ view });
              onNavigate?.();
            }}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{copy.nav[view as keyof typeof copy.nav]}</span>
            {count > 0 && <b className={s.navCount}>{count}</b>}
          </button>
        );
      })}
    </nav>
  );
}

function SideBottom({ labels, requestHref, onReset }: { labels: ShellLabels; requestHref: string; onReset: () => void }) {
  const { copy, setPicker } = useCourse();
  return (
    <div className={s.sideBottom}>
      <div className={s.termCard}>
        <span>{copy.shell.term}</span>
        <strong>
          {copy.shell.termYear} <em>{copy.shell.termName}</em>
        </strong>
        <div className={s.termTrack}>
          <i />
        </div>
        <small>{copy.shell.termNote}</small>
      </div>
      <Link href={requestHref} className={s.requestLink}>
        {labels.request}
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
      <button type="button" className={s.navItem} onClick={() => setPicker(true)}>
        <Repeat size={17} aria-hidden="true" />
        <span>{copy.shell.switchRole}</span>
      </button>
      <button type="button" className={s.navItem} onClick={onReset}>
        <RotateCcw size={17} aria-hidden="true" />
        <span>{copy.shell.resetDemo}</span>
      </button>
      <div className={s.sideFooter}>
        <span>{copy.brand}</span>
        <span>{labels.badge} · v1.0</span>
      </div>
    </div>
  );
}

function WorkspaceCard() {
  const { copy, role } = useCourse();
  const Icon = roleIcons[role];
  return (
    <div className={s.workspaceCard}>
      <span className={s.softIcon} aria-hidden="true">
        <Icon size={18} />
      </span>
      <div>
        <strong>{copy.roleWorkspace[role]}</strong>
        <small>{copy.roles[role]}</small>
      </div>
    </div>
  );
}

export function Sidebar({ labels, requestHref, onReset }: { labels: ShellLabels; requestHref: string; onReset: () => void }) {
  const { copy, go } = useCourse();
  return (
    <aside className={s.sidebar}>
      <button type="button" onClick={() => go({ view: "dashboard" })} aria-label={copy.nav.dashboard} style={{ textAlign: "left" }}>
        <Brand badge={labels.badge} />
      </button>
      <WorkspaceCard />
      <div className={s.navLabel}>{copy.navSection}</div>
      <NavList />
      <SideBottom labels={labels} requestHref={requestHref} onReset={onReset} />
    </aside>
  );
}

/** Mobile navigation drawer: native modal <dialog> in the top layer. */
export function Drawer({ open, onClose, labels, requestHref, onReset }: { open: boolean; onClose: () => void; labels: ShellLabels; requestHref: string; onReset: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { copy } = useCourse();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={s.drawer}
      aria-label={copy.workspace}
      onClose={() => open && onClose()}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (e.target === e.currentTarget && (e.clientX > r.right || e.clientX < r.left || e.clientY < r.top || e.clientY > r.bottom)) onClose();
      }}
    >
      {open && (
        <div className={s.drawerInner}>
          <div className={s.drawerHead}>
            <Brand badge={labels.badge} />
            <button type="button" className={s.iconBtn} onClick={onClose} aria-label={copy.shell.closeMenu}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className={s.drawerRoles}>
            <div className={s.roleLabel} id="cp-drawer-role" style={{ marginBottom: 6 }}>
              {copy.shell.roleSwitch}
            </div>
            <RoleSwitch id="cp-drawer-role" onPick={onClose} />
          </div>
          <div className={s.navLabel}>{copy.navSection}</div>
          <NavList onNavigate={onClose} />
          <SideBottom
            labels={labels}
            requestHref={requestHref}
            onReset={() => {
              onClose();
              onReset();
            }}
          />
        </div>
      )}
    </dialog>
  );
}

/** Small disclosure popover: closes on outside pointer, Escape (focus returns to the trigger). */
function usePopover() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return { open, setOpen, wrap, trigger };
}

function Notifications() {
  const { copy, role, data, setData, go } = useCourse();
  const pop = usePopover();
  const notices = data.notices.filter((n) => n.role === role);
  const unread = notices.filter((n) => !n.read).length;
  return (
    <div className={s.anchor} ref={pop.wrap}>
      <button
        ref={pop.trigger}
        type="button"
        className={s.iconBtn}
        aria-expanded={pop.open}
        aria-controls="cp-notices"
        aria-label={`${copy.nav.notifications}${unread ? ` (${fmt(copy.shell.unread, { n: unread })})` : ""}`}
        onClick={() => pop.setOpen(!pop.open)}
      >
        <Bell size={20} aria-hidden="true" />
        {unread > 0 && <span className={s.bellDot}>{unread}</span>}
      </button>
      {pop.open && (
        <div id="cp-notices" className={clsx(s.popover, s.noticePop)}>
          <div className={s.progressHead} style={{ alignItems: "center", marginBottom: 4 }}>
            <h2>{copy.notifications.title}</h2>
            <button
              type="button"
              className={s.textLink}
              onClick={() => setData((d) => ({ ...d, notices: d.notices.map((n) => (n.role === role ? { ...n, read: true } : n)) }))}
            >
              {copy.notifications.markAll}
            </button>
          </div>
          {notices.slice(0, 5).map((n) => {
            const text = noticeText(copy, n);
            return (
              <button
                key={n.id}
                type="button"
                className={clsx(s.noticeRow, !n.read && s.unread)}
                onClick={() => {
                  setData((d) => ({ ...d, notices: d.notices.map((x) => (x.id === n.id ? { ...x, read: true } : x)) }));
                  pop.setOpen(false);
                  go(n.target);
                }}
              >
                <span className={s.noticeDot} aria-hidden="true" />
                <span>
                  <strong>{text.title}</strong>
                  <p>{text.body}</p>
                  <small>{timeAgo(copy, n.ago)}</small>
                </span>
              </button>
            );
          })}
          <div className={s.popFoot}>
            <button
              type="button"
              className={s.textLink}
              onClick={() => {
                pop.setOpen(false);
                go({ view: "notifications" });
              }}
            >
              {copy.notifications.viewAll}
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Account({ onReset }: { onReset: () => void }) {
  const { copy, role, setRole, setPicker, go, catalog, studentName, teacherName } = useCourse();
  const pop = usePopover();
  const name = role === "student" ? studentName(catalog.me.student) : role === "teacher" ? teacherName(catalog.me.teacher) : copy.people.manager;
  const close = () => pop.setOpen(false);
  return (
    <div className={s.anchor} ref={pop.wrap}>
      <button ref={pop.trigger} type="button" className={s.account} aria-expanded={pop.open} aria-controls="cp-account" aria-label={copy.shell.account} onClick={() => pop.setOpen(!pop.open)}>
        {role === "manager" ? (
          <span aria-hidden="true" className={clsx(s.avatar, s.avatarSm, s.t2)}>
            AM
          </span>
        ) : (
          <Avatar n={1} size="sm" />
        )}
        <span className={s.accountText}>
          <strong>{name}</strong>
          <small>{copy.roleTitles[role]}</small>
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {pop.open && (
        <div id="cp-account" className={clsx(s.popover, s.menu)}>
          <div className={s.menuLabel}>{copy.shell.roleSwitch}</div>
          {(["student", "teacher", "manager"] as Role[]).map((r) => {
            const Icon = roleIcons[r];
            return (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => {
                  close();
                  if (r !== role) setRole(r);
                }}
              >
                <Icon size={15} aria-hidden="true" />
                {copy.roles[r]}
                {role === r && <Check size={15} aria-hidden="true" style={{ marginLeft: "auto", color: "#246c55" }} />}
              </button>
            );
          })}
          <hr />
          {role === "student" && (
            <button
              type="button"
              onClick={() => {
                close();
                go({ view: "profile" });
              }}
            >
              <UserRound size={15} aria-hidden="true" />
              {copy.shell.myWorkspace}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              close();
              setPicker(true);
            }}
          >
            <Repeat size={15} aria-hidden="true" />
            {copy.shell.rolePicker}
          </button>
          <button
            type="button"
            onClick={() => {
              close();
              onReset();
            }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            {copy.shell.resetDemo}
          </button>
        </div>
      )}
    </div>
  );
}

export function Topbar({ labels, onMenu, onReset }: { labels: ShellLabels; onMenu: () => void; onReset: () => void }) {
  const { copy, role } = useCourse();
  return (
    <header className={s.topbar}>
      <div className={s.topLeft}>
        <button type="button" className={clsx(s.iconBtn, s.mobileOnly)} onClick={onMenu} aria-label={copy.shell.openMenu}>
          <Menu size={21} aria-hidden="true" />
        </button>
        <span className={s.crumbs}>
          <span>{copy.workspace}</span>
          <span aria-hidden="true">/</span>
          <strong>{copy.roleWorkspace[role]}</strong>
        </span>
        <span className={s.mobileOnly}>
          <Brand badge={labels.badge} />
        </span>
      </div>
      <div className={s.topRight}>
        <span className={s.roleSwitchTop}>
          <span className={s.roleLabel} id="cp-top-role">
            {copy.shell.roleSwitch}
          </span>
          <RoleSwitch id="cp-top-role" />
        </span>
        <span className={s.divider} aria-hidden="true" />
        <Notifications />
        <Account onReset={onReset} />
      </div>
    </header>
  );
}

export function Footer({ labels, onReset }: { labels: ShellLabels; onReset: () => void }) {
  const { copy } = useCourse();
  return (
    <footer className={s.footer}>
      <span>
        <span className={s.badgePill}>{labels.badge}</span>
        {labels.disclaimer}
      </span>
      <span>
        <i className={s.dot} aria-hidden="true" />
        {copy.shell.saved}
        <button type="button" className={s.textLink} onClick={onReset}>
          <RotateCcw size={13} aria-hidden="true" />
          {copy.shell.resetDemo}
        </button>
      </span>
    </footer>
  );
}

export function ResetDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { copy, resetDemo } = useCourse();
  return (
    <Modal open={open} onClose={onClose} title={copy.shell.resetTitle} description={copy.shell.resetText}>
      <div className={s.modalActions}>
        <Btn onClick={onClose}>{copy.shell.cancel}</Btn>
        <Btn
          primary
          onClick={() => {
            resetDemo();
            onClose();
          }}
        >
          <RotateCcw size={15} aria-hidden="true" />
          {copy.shell.resetConfirm}
        </Btn>
      </div>
    </Modal>
  );
}

export function Toast() {
  const { message } = useCourse();
  if (!message) return null;
  return (
    <div key={message.id} className={s.toast} role="status" aria-live="polite">
      <CheckCircle2 size={18} aria-hidden="true" />
      {message.text}
    </div>
  );
}

/** Full-screen role picker (the "login" of the source app). */
export function RolePicker({ labels, requestHref, onReset }: { labels: ShellLabels; requestHref: string; onReset: () => void }) {
  const { copy, role, setRole, setPicker } = useCourse();
  const [choice, setChoice] = useState<Role>(role);
  const bars = [32, 45, 38, 56, 64, 58, 76, 88, 83, 95];
  return (
    <div className={s.picker}>
      <section className={s.story}>
        <Brand badge={labels.badge} />
        <div className={s.storyBody}>
          <span className={s.eyebrow}>{copy.picker.storyEyebrow}</span>
          <p className={s.storyTitle}>{copy.picker.storyTitle}</p>
          <p>{copy.picker.storyText}</p>
          <div className={s.storyCard} aria-hidden="true">
            <div>
              <span>{copy.picker.insight}</span>
              <span>{copy.shell.termName}</span>
            </div>
            <div className={s.miniBars}>
              {bars.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div>
              <strong>84%</strong>
              <em>{copy.picker.insightGrowth}</em>
            </div>
          </div>
        </div>
        <p className={s.storyFoot}>{labels.disclaimer}</p>
      </section>
      <section className={s.pickerForm}>
        <div className={s.pickerBottom}>
          <span className={s.pickerBrand}>
            <Brand badge={labels.badge} />
          </span>
          <span className={s.eyebrow}>{copy.picker.eyebrow}</span>
        </div>
        <div className={s.pickerInner}>
          <h1>{copy.picker.title}</h1>
          <p>{copy.picker.text}</p>
          <div className={s.roleOptions} role="radiogroup" aria-label={copy.picker.title}>
            {(["student", "teacher", "manager"] as Role[]).map((r) => {
              const Icon = roleIcons[r];
              return (
                <button key={r} type="button" role="radio" aria-checked={choice === r} className={s.roleOption} onClick={() => setChoice(r)}>
                  <span className={s.roleIcon} aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span>
                    <strong>{copy.roles[r]}</strong>
                    <small>{copy.picker.descriptions[r]}</small>
                  </span>
                  <span className={s.roleRadio} aria-hidden="true">
                    {choice === r && <Check size={13} />}
                  </span>
                </button>
              );
            })}
          </div>
          <Btn primary full onClick={() => (choice === role ? setPicker(false) : setRole(choice))} style={{ justifyContent: "space-between", minHeight: 48 }}>
            {copy.picker.enter}: {copy.roles[choice]}
            <ArrowRight size={18} aria-hidden="true" />
          </Btn>
          <p className={s.pickerNote}>{labels.disclaimer}</p>
          <div className={s.pickerBottom} style={{ marginTop: 22 }}>
            <button type="button" className={s.textLink} onClick={() => setPicker(false)}>
              {copy.picker.back}
            </button>
            <button type="button" className={s.textLink} onClick={onReset}>
              <RotateCcw size={13} aria-hidden="true" />
              {copy.shell.resetDemo}
            </button>
          </div>
        </div>
        <div className={s.pickerBottom}>
          <Link href={requestHref} className={s.textLink}>
            {labels.request}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
