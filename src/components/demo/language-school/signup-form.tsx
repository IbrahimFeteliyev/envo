"use client";

import { clsx } from "clsx";
import { ArrowUpRight, CircleCheck, Info, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { extraProgramIds, type ProgramId } from "./data";
import { useDemo } from "./demo-context";
import { s } from "./styles";

type Errors = { name?: string; phone?: string; program?: string };

/**
 * Trial-lesson sign-up. Validates locally and shows a confirmation that clearly
 * says it is a demo: no request is made and nothing is stored.
 */
export function SignupForm({ variant = "dark", autoFocus = false }: { variant?: "dark" | "light"; autoFocus?: boolean }) {
  const { copy, labels, requestHref, program, setProgram } = useDemo();
  const t = copy.form;
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<{ name: string; program: ProgramId } | null>(null);

  const programs: { id: ProgramId; label: string }[] = [
    ...copy.courses.items.map((c) => ({ id: c.id, label: c.title })),
    ...extraProgramIds.map((p) => ({ id: p, label: t.extraPrograms[p] })),
  ];
  const programLabel = (value: ProgramId) => programs.find((p) => p.id === value)?.label ?? "";

  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    const next: Errors = {};
    if (name.length < 2) next.name = t.errors.name;
    if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 9 || digits.length > 15) next.phone = t.errors.phone;
    if (!program) next.program = t.errors.program;
    setErrors(next);
    const first = (Object.keys(next) as (keyof Errors)[])[0];
    if (first) {
      (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (program) setDone({ name, program });
  }

  const rootClass = clsx(s.form, variant === "light" && s.formLight);

  if (done) {
    return (
      <div className={rootClass}>
        <div ref={successRef} className={s.success} role="status" tabIndex={-1}>
          <CircleCheck className={s.successIcon} size={44} strokeWidth={1.5} aria-hidden="true" />
          <h3 className={s.successTitle}>{t.success.title}</h3>
          <p className={s.successText}>{t.success.text}</p>
          <dl className={s.summary}>
            <dt>{t.success.name}</dt>
            <dd>{done.name}</dd>
            <dt>{t.success.program}</dt>
            <dd>{programLabel(done.program)}</dd>
          </dl>
          <div className={s.successActions}>
            <button
              type="button"
              className={`${s.button} ${s.coral}`}
              onClick={() => {
                setDone(null);
                setErrors({});
                setProgram("");
              }}
            >
              <RotateCcw size={17} aria-hidden="true" />
              {t.success.reset}
            </button>
            <Link href={requestHref} className={s.requestLink}>
              {labels.request} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} className={rootClass} onSubmit={submit} noValidate>
      {variant === "dark" && (
        <>
          <h3 className={s.formTitle}>{t.title}</h3>
          <p className={s.formIntro}>{t.intro}</p>
        </>
      )}
      {variant === "light" && <p className={s.formIntro}>{t.intro}</p>}

      <div className={s.field}>
        <label className={s.label} htmlFor={`${id}-name`}>
          {t.name}
        </label>
        <input
          {...field("name")}
          className={s.input}
          placeholder={t.namePlaceholder}
          autoComplete="given-name"
          maxLength={80}
          data-autofocus={autoFocus ? "" : undefined}
          onChange={() => errors.name && setErrors((old) => ({ ...old, name: undefined }))}
        />
        {errors.name && (
          <p className={s.fieldError} id={`${id}-name-error`}>
            {errors.name}
          </p>
        )}
      </div>

      <div className={s.field}>
        <label className={s.label} htmlFor={`${id}-phone`}>
          {t.phone}
        </label>
        <input
          {...field("phone")}
          className={s.input}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t.phonePlaceholder}
          maxLength={24}
          onChange={() => errors.phone && setErrors((old) => ({ ...old, phone: undefined }))}
        />
        {errors.phone && (
          <p className={s.fieldError} id={`${id}-phone-error`}>
            {errors.phone}
          </p>
        )}
      </div>

      <div className={s.field}>
        <label className={s.label} htmlFor={`${id}-program`}>
          {t.program}
        </label>
        <select
          {...field("program")}
          className={`${s.input} ${s.select}`}
          value={program}
          onChange={(e) => {
            setProgram(e.target.value as ProgramId | "");
            setErrors((old) => ({ ...old, program: undefined }));
          }}
        >
          <option className={s.option} value="">
            {t.programPlaceholder}
          </option>
          {programs.map((p) => (
            <option key={p.id} className={s.option} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {errors.program && (
          <p className={s.fieldError} id={`${id}-program-error`}>
            {errors.program}
          </p>
        )}
      </div>

      <button type="submit" className={`${s.button} ${s.coral} ${s.formSubmit}`}>
        {t.submit} <ArrowUpRight size={19} aria-hidden="true" />
      </button>
      <p className={s.formNote}>
        <Info size={15} aria-hidden="true" />
        {t.note}
      </p>
    </form>
  );
}
