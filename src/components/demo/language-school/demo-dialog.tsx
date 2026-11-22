"use client";

import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useId, useRef, type MouseEvent } from "react";
import { useLenis } from "@/components/motion/smooth-scroll";
import { courseThemes } from "./data";
import { useDemo, type ModalState } from "./demo-context";
import { s } from "./styles";
import { LevelTest } from "./level-test";
import { SignupForm } from "./signup-form";

/** Renders the active demo dialog (course details, level check, services, sign-up, info). */
export function DialogHost() {
  const { modal } = useDemo();
  return modal ? <Dialog modal={modal} /> : null;
}

function modalKey(modal: ModalState) {
  if (modal.type === "course") return `course-${modal.id}`;
  if (modal.type === "info") return `info-${modal.kind}`;
  return modal.type;
}

function Dialog({ modal }: { modal: ModalState }) {
  const { copy, close, choose } = useDemo();
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const titleId = useId();
  const key = modalKey(modal);

  // Open as a modal (top layer), lock page scroll, restore focus on close.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    if (!el.open) el.showModal();
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      if (el.open) el.close();
      root.style.overflow = overflow;
      lenis?.start();
      previous?.focus({ preventScroll: true });
    };
  }, [lenis]);

  // When the content changes (e.g. course → sign-up), move focus into the new content.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = 0;
    const target = el.querySelector<HTMLElement>("[data-autofocus]") ?? el.querySelector<HTMLElement>("h2");
    target?.focus({ preventScroll: true });
  }, [key]);

  function onClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }

  let title = "";
  let body = null;

  if (modal.type === "course") {
    const course = copy.courses.items.find((c) => c.id === modal.id) ?? copy.courses.items[0];
    const theme = courseThemes[course.id];
    const price = [copy.courses.pricePrefix, theme.price, copy.courses.priceUnit].filter(Boolean).join(" ");
    title = course.title;
    body = (
      <div>
        <span className={s.courseLevel} style={{ color: theme.accent, borderColor: theme.border, background: theme.accentSoft }}>
          {course.level}
        </span>
        <p className={s.dialogText}>{course.details}</p>
        <ul className={s.dialogList}>
          {course.outcomes.map((item) => (
            <li key={item} className={s.dialogListItem}>
              <Check size={17} style={{ color: theme.accent }} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className={s.priceBox} style={{ background: theme.bg, borderColor: theme.border }}>
          <span className={s.priceBoxLabel}>{copy.courseDialog.priceLabel}</span>
          <span className={s.priceBoxVal} style={{ color: theme.accent }}>
            {price}
          </span>
        </div>
        <p className={s.dialogNote}>{copy.courseDialog.note}</p>
        <button type="button" className={`${s.button} ${s.coral} ${s.dialogCta}`} onClick={() => choose(course.id)}>
          {copy.courseDialog.cta} <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>
    );
  } else if (modal.type === "level") {
    title = copy.level.title;
    body = <LevelTest onTrial={() => choose("level")} />;
  } else if (modal.type === "abroad") {
    const c = copy.abroadDialog;
    title = c.title;
    body = (
      <div>
        <p className={s.dialogText}>{c.intro}</p>
        <ol className={s.steps}>
          {c.steps.map((step, i) => (
            <li key={step.title} className={s.step}>
              <span className={s.stepNum}>0{i + 1}</span>
              <div>
                <h3 className={s.stepTitle}>{step.title}</h3>
                <p className={s.stepText}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={s.dialogNote}>{c.note}</p>
        <button type="button" className={`${s.button} ${s.coral} ${s.dialogCta}`} onClick={() => choose("abroad")}>
          {c.cta} <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>
    );
  } else if (modal.type === "speaking") {
    const c = copy.speakingDialog;
    title = c.title;
    body = (
      <div>
        <p className={s.dialogText}>{c.intro}</p>
        <ul className={s.dialogList}>
          {c.points.map((item) => (
            <li key={item} className={s.dialogListItem}>
              <Check size={17} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <p className={s.dialogNote}>{c.note}</p>
        <button type="button" className={`${s.button} ${s.coral} ${s.dialogCta}`} onClick={() => choose("club")}>
          {c.cta} <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </div>
    );
  } else if (modal.type === "signup") {
    title = copy.signup.title;
    body = <SignupForm variant="light" autoFocus />;
  } else {
    const c = copy.info[modal.kind];
    title = c.title;
    body = (
      <div>
        <p className={s.dialogText}>{c.text}</p>
        <button type="button" className={`${s.button} ${s.navyBtn} ${s.dialogCta}`} onClick={close}>
          {copy.info.ok}
        </button>
      </div>
    );
  }

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-labelledby={titleId}
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={onClick}
    >
      <button type="button" className={`${s.iconButton} ${s.dialogClose}`} aria-label={copy.dialog.close} onClick={close}>
        <X size={20} aria-hidden="true" />
      </button>
      <p className={`${s.eyebrow} ${s.dialogEyebrow}`}>
        <span className={s.eyebrowLine} aria-hidden="true" />
        {copy.dialog.eyebrow}
      </p>
      <h2 id={titleId} tabIndex={-1} className={s.dialogTitle}>
        {title}
      </h2>
      <div key={key}>{body}</div>
    </dialog>
  );
}
