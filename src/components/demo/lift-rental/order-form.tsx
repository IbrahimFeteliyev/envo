"use client";

import { ArrowRight, ArrowUpRight, CircleCheck, Info, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Copy } from "./content";
import { s } from "./styles";
import { useOrder, type Choice } from "./order-context";

type Fields = { date: string; duration: string; description: string; name: string; phone: string };
type FieldKey = "height" | "date" | "description" | "name" | "phone";
type Errors = Partial<Record<FieldKey, string>>;
type Sent = { choice: Exclude<Choice, null>; date: string; duration: string; name: string };

const ORDER: FieldKey[] = ["height", "date", "description", "name", "phone"];

const pad = (n: number) => String(n).padStart(2, "0");
const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const noopSubscribe = () => () => {};

/** Today's date (local), computed on the client only — empty during prerender. */
function useToday() {
  return useSyncExternalStore(noopSubscribe, todayIso, () => "");
}

function validate(choice: Choice, f: Fields, min: string, e: Copy["form"]["errors"]): Errors {
  const errors: Errors = {};
  if (choice === null) errors.height = e.height;
  if (!f.date) errors.date = e.date;
  else if (min && f.date < min) errors.date = e.datePast;
  if (f.description.trim().length < 10) errors.description = e.description;
  if (f.name.trim().length < 2) errors.name = e.name;
  const digits = f.phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(f.phone.trim()) || digits.length < 7 || digits.length > 15) errors.phone = e.phone;
  return errors;
}

/** "2027-03-15" → "15 mart 2027" with the copy's month names (Intl month data varies by browser). */
function formatDate(iso: string, months: readonly string[]) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || !months[m - 1]) return iso;
  return `${d} ${months[m - 1]} ${y}`;
}

const inputBase =
  "mt-2 block w-full rounded-2xl border bg-(--lr-paper) px-4 py-3.5 text-base text-(--lr-ink) transition-colors placeholder:text-(--lr-smoke)/70 focus:border-(--lr-gold-3)";
const labelBase = "block text-sm font-medium text-(--lr-ink)";

export function OrderForm({
  copy,
  heights,
  unit,
  badge,
  requestHref,
  requestLabel,
}: {
  copy: Copy["form"];
  heights: number[];
  unit: string;
  badge: string;
  requestHref: string;
  requestLabel: string;
}) {
  const { choice, setChoice, pickTick } = useOrder();
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const minDate = useToday();

  const [fields, setFields] = useState<Fields>({ date: "", duration: copy.durations[1], description: "", name: "", phone: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // A platform picked elsewhere on the page: show the form and move focus to the chosen option.
  useEffect(() => {
    if (pickTick === 0) return;
    setSent(null);
    const t = window.setTimeout(() => {
      formRef.current?.querySelector<HTMLInputElement>("input[type=radio]:checked")?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(t);
  }, [pickTick]);

  useEffect(() => {
    if (!sent) return;
    doneRef.current?.focus({ preventScroll: true });
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) cardRef.current?.scrollIntoView({ block: "start" });
  }, [sent]);

  const update = (key: keyof Fields, value: string) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (attempted) setErrors(validate(choice, next, minDate, copy.errors));
  };

  const choose = (next: Choice) => {
    setChoice(next);
    if (attempted) setErrors(validate(next, fields, minDate, copy.errors));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(choice, fields, minDate, copy.errors);
    setErrors(errs);
    setAttempted(true);
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      const el =
        first === "height"
          ? formRef.current?.querySelector<HTMLInputElement>("input[type=radio]")
          : document.getElementById(id(first));
      el?.focus();
      return;
    }
    // Demo only: nothing is sent or stored — the request just stays in local state.
    setSent({ choice: choice as Exclude<Choice, null>, date: fields.date, duration: fields.duration, name: fields.name.trim() });
  };

  const reset = () => {
    setFields({ date: "", duration: copy.durations[1], description: "", name: "", phone: "" });
    setErrors({});
    setAttempted(false);
    setSent(null);
  };

  const describedBy = (k: FieldKey, hint?: string) => [hint, errors[k] ? id(`${k}-error`) : null].filter(Boolean).join(" ") || undefined;
  const fieldClass = (k: FieldKey) => `${inputBase} ${errors[k] ? "border-(--lr-danger)" : "border-(--lr-ink)/15 hover:border-(--lr-ink)/30"}`;
  const errorText = (k: FieldKey) =>
    errors[k] ? (
      <p id={id(`${k}-error`)} className="mt-2 text-sm text-(--lr-danger)">
        {errors[k]}
      </p>
    ) : null;

  const errorCount = Object.keys(errors).length;

  return (
    <div ref={cardRef} className={`${s.anchor} rounded-[2rem] border border-(--lr-ink)/[0.07] bg-white p-6 shadow-[0_30px_80px_-40px_rgb(18_18_20/0.35)] sm:p-8 md:p-10`}>
      {sent ? (
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-(--lr-gold)/25 text-(--lr-gold-3)">
              <CircleCheck className="size-7" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="rounded-full bg-(--lr-ink) px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">{badge}</span>
          </div>
          <h3 ref={doneRef} tabIndex={-1} className={`${s.display} mt-7 text-3xl font-semibold tracking-tight text-(--lr-ink) outline-none md:text-4xl`}>
            {copy.success.title}
          </h3>
          <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-(--lr-paper-2) p-4 text-sm leading-relaxed text-(--lr-stone)">
            <Info className="mt-0.5 size-4 shrink-0 text-(--lr-gold-3)" aria-hidden="true" />
            {copy.success.text}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-(--lr-ink)/[0.07] text-sm">
            {[
              [copy.success.platform, sent.choice === "unsure" ? copy.success.unsure : `${sent.choice} ${unit}`],
              [copy.success.date, formatDate(sent.date, copy.success.months)],
              [copy.success.duration, sent.duration],
              [copy.success.name, sent.name],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col bg-(--lr-paper) p-4">
                <dt className="text-(--lr-smoke)">{k}</dt>
                <dd className="mt-1 font-semibold break-words text-(--lr-ink)">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-(--lr-stone)">{copy.success.requestLead}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href={requestHref}
              className="inline-flex items-center gap-2 rounded-full bg-(--lr-ink) px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-(--lr-ink)/85"
            >
              {requestLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full border border-(--lr-ink)/15 px-6 py-3.5 text-sm font-medium text-(--lr-ink) transition hover:border-(--lr-ink)/40"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              {copy.success.again}
            </button>
          </div>
        </div>
      ) : (
        <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={id("title")}>
          <h3 id={id("title")} className="sr-only">
            {copy.title}
          </h3>

          <fieldset aria-describedby={errors.height ? id("height-error") : undefined}>
            <legend className={labelBase}>{copy.height}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...heights, "unsure" as const].map((h) => {
                const active = choice === h;
                return (
                  <label
                    key={h}
                    className={`${s.display} relative cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold tabular-nums transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--lr-gold-3) ${
                      active
                        ? "border-(--lr-gold) bg-(--lr-gold) text-(--lr-ink)"
                        : errors.height
                          ? "border-(--lr-danger)/60 text-(--lr-ink)/80 hover:border-(--lr-ink)/40"
                          : "border-(--lr-ink)/15 text-(--lr-ink)/80 hover:border-(--lr-ink)/40 hover:text-(--lr-ink)"
                    }`}
                  >
                    <input
                      type="radio"
                      name={id("height")}
                      value={h}
                      checked={active}
                      onChange={() => choose(h)}
                      aria-invalid={errors.height ? true : undefined}
                      className="sr-only"
                    />
                    {h === "unsure" ? copy.unsure : `${h} ${unit}`}
                  </label>
                );
              })}
            </div>
            {errorText("height")}
          </fieldset>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={id("date")} className={labelBase}>
                {copy.date}
              </label>
              <input
                id={id("date")}
                type="date"
                min={minDate || undefined}
                value={fields.date}
                onChange={(e) => update("date", e.target.value)}
                aria-invalid={errors.date ? true : undefined}
                aria-describedby={describedBy("date")}
                required
                className={fieldClass("date")}
              />
              {errorText("date")}
            </div>
            <div>
              <label htmlFor={id("duration")} className={labelBase}>
                {copy.duration}
              </label>
              <select
                id={id("duration")}
                value={fields.duration}
                onChange={(e) => update("duration", e.target.value)}
                className={`${inputBase} border-(--lr-ink)/15 hover:border-(--lr-ink)/30`}
              >
                {copy.durations.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor={id("description")} className={labelBase}>
              {copy.description}
            </label>
            <textarea
              id={id("description")}
              rows={3}
              maxLength={500}
              value={fields.description}
              onChange={(e) => update("description", e.target.value)}
              aria-invalid={errors.description ? true : undefined}
              aria-describedby={describedBy("description", id("description-hint"))}
              required
              className={`${fieldClass("description")} resize-y`}
            />
            <p id={id("description-hint")} className="mt-2 text-sm text-(--lr-smoke)">
              {copy.descriptionHint}
            </p>
            {errorText("description")}
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={id("name")} className={labelBase}>
                {copy.name}
              </label>
              <input
                id={id("name")}
                type="text"
                autoComplete="name"
                maxLength={80}
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describedBy("name")}
                required
                className={fieldClass("name")}
              />
              {errorText("name")}
            </div>
            <div>
              <label htmlFor={id("phone")} className={labelBase}>
                {copy.phone}
              </label>
              <input
                id={id("phone")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={24}
                placeholder={copy.phonePlaceholder}
                value={fields.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={describedBy("phone")}
                required
                className={fieldClass("phone")}
              />
              {errorText("phone")}
            </div>
          </div>

          {errorCount > 0 && (
            <p role="alert" className="mt-6 rounded-2xl border border-(--lr-danger)/25 bg-(--lr-danger)/[0.06] px-4 py-3 text-sm font-medium text-(--lr-danger)">
              {copy.errors.summary}
            </p>
          )}

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-(--lr-gold) px-7 py-4 text-base font-semibold whitespace-nowrap text-(--lr-ink) transition-all duration-500 hover:bg-(--lr-gold-2) hover:shadow-[0_12px_40px_-12px_rgb(232_181_58/0.8)]"
            >
              {copy.submit}
              <ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <p className="flex items-center gap-2 text-sm text-(--lr-smoke)">
              <Info className="size-4 shrink-0 text-(--lr-gold-3)" aria-hidden="true" />
              {copy.demoNote}
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
