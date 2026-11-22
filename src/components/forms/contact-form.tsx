"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, Info, Loader2, Lock } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { submitLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

export interface ContactFormLabels {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  company: string;
  companyPlaceholder: string;
  topic: string;
  industry: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  messagePlaceholder: string;
  consent: string;
  submit: string;
  sending: string;
  successTitle: string;
  successText: string;
  again: string;
  disabled: string;
  privacy: string;
  errors: { required: string; email: string; phone: string; consent: string; generic: string };
}

type Values = {
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  industry: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
};

const empty: Values = {
  name: "",
  email: "",
  phone: "",
  company: "",
  topic: "",
  industry: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
};

function validate(v: Values, e: ContactFormLabels["errors"]) {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (!v.name.trim()) errors.name = e.required;
  if (!v.email.trim()) errors.email = e.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = e.email;
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(v.phone.trim())) errors.phone = e.phone;
  if (!v.consent) errors.consent = e.consent;
  return errors;
}

/**
 * Project brief form — validated on the client and delivered by the
 * `submitLead` Server Action (`src/lib/leads.ts`). When lead delivery is not
 * configured (`enabled` is false) the form stays visible but cannot be sent.
 *
 * Query params pre-select answers, e.g. `?service=web&request=demo&industry=cafe`
 * (hero planner, service pages and the "demo for my business" buttons).
 */
export function ContactForm({
  labels,
  topics,
  industries,
  services,
  budgets,
  timelines,
  locale,
  enabled,
}: {
  labels: ContactFormLabels;
  topics: Option[];
  industries: Option[];
  services: Option[];
  budgets: Option[];
  timelines: Option[];
  locale: string;
  enabled: boolean;
}) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const noticeId = useId();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pick = (key: string, list: Option[]) => {
      const value = params.get(key);
      return value && list.some((o) => o.value === value) ? value : "";
    };
    const prefill = {
      topic: pick("request", topics),
      industry: pick("industry", industries),
      service: pick("service", services),
      budget: pick("budget", budgets),
      timeline: pick("timeline", timelines),
    };
    if (Object.values(prefill).some(Boolean)) setValues((v) => ({ ...v, ...prefill }));
  }, [topics, industries, services, budgets, timelines]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!enabled) return;
    const found = validate(values, labels.errors);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const result = await submitLead({
      ...values,
      industry: values.topic === "demo" ? values.industry : "",
      locale,
      source: "contact-page",
    }).catch(() => ({ ok: false }));
    setStatus(result.ok ? "done" : "error");
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <m.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex min-h-[32rem] flex-col items-center justify-center text-center"
            role="status"
          >
            <m.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
              className="grid size-20 place-items-center rounded-full bg-mint text-mint-ink"
            >
              <Check className="size-9" strokeWidth={2.5} aria-hidden="true" />
            </m.span>
            <p className="mt-8 text-3xl font-semibold tracking-[-0.03em] text-ink">{labels.successTitle}</p>
            <p className="mt-3 max-w-sm text-muted">{labels.successText}</p>
            <button
              type="button"
              onClick={() => {
                setValues(empty);
                setStatus("idle");
              }}
              className="mt-8 rounded-full bg-mist px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-line hover:bg-cloud"
            >
              {labels.again}
            </button>
          </m.div>
        ) : (
          <m.form key="form" exit={{ opacity: 0, y: -10 }} onSubmit={onSubmit} noValidate className="space-y-7">
            <ChipGroup label={labels.topic} name="topic" options={topics} value={values.topic} onChange={(v) => set("topic", v)} />

            <AnimatePresence initial={false}>
              {values.topic === "demo" && (
                <m.div
                  key="industry"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <ChipGroup label={labels.industry} name="industry" options={industries} value={values.industry} onChange={(v) => set("industry", v)} />
                </m.div>
              )}
            </AnimatePresence>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={labels.name} error={errors.name} required>
                {(id, describedBy) => (
                  <input id={id} name="name" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} placeholder={labels.namePlaceholder} aria-invalid={!!errors.name} aria-describedby={describedBy} className={inputClass} />
                )}
              </Field>
              <Field label={labels.email} error={errors.email} required>
                {(id, describedBy) => (
                  <input id={id} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => set("email", e.target.value)} placeholder={labels.emailPlaceholder} aria-invalid={!!errors.email} aria-describedby={describedBy} className={inputClass} />
                )}
              </Field>
              <Field label={labels.phone} error={errors.phone}>
                {(id, describedBy) => (
                  <input id={id} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} placeholder={labels.phonePlaceholder} aria-invalid={!!errors.phone} aria-describedby={describedBy} className={inputClass} />
                )}
              </Field>
              <Field label={labels.company}>
                {(id) => (
                  <input id={id} name="company" autoComplete="organization" value={values.company} onChange={(e) => set("company", e.target.value)} placeholder={labels.companyPlaceholder} className={inputClass} />
                )}
              </Field>
            </div>

            <ChipGroup label={labels.service} name="service" options={services} value={values.service} onChange={(v) => set("service", v)} />
            <ChipGroup label={labels.budget} name="budget" options={budgets} value={values.budget} onChange={(v) => set("budget", v)} />
            <ChipGroup label={labels.timeline} name="timeline" options={timelines} value={values.timeline} onChange={(v) => set("timeline", v)} />

            <Field label={labels.message}>
              {(id) => (
                <textarea id={id} name="message" rows={5} value={values.message} onChange={(e) => set("message", e.target.value)} placeholder={labels.messagePlaceholder} className={cn(inputClass, "h-auto resize-y py-4 leading-relaxed")} />
              )}
            </Field>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm text-body">
                <input
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-md bg-white ring-1 ring-line-strong transition checked:bg-ink checked:ring-ink checked:[background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%223.5%22%3E%3Cpath%20d=%22M5%2012l5%205L20%207%22/%3E%3C/svg%3E')] checked:bg-[length:14px] checked:bg-center checked:bg-no-repeat aria-invalid:ring-accent"
                />
                <span>{labels.consent}</span>
              </label>
              {errors.consent && (
                <p id="consent-error" className="mt-2 pl-8 text-sm text-accent-hover" role="alert">
                  {errors.consent}
                </p>
              )}
            </div>

            {status === "error" && (
              <p className="rounded-2xl bg-accent-soft px-4 py-3 text-sm text-accent-hover" role="alert">
                {labels.errors.generic}
              </p>
            )}

            {!enabled && (
              <p id={noticeId} className="flex items-start gap-3 rounded-2xl bg-mist px-4 py-3 text-sm text-body ring-1 ring-line">
                <Info className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                {labels.disabled}
              </p>
            )}

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={!enabled || status === "sending"}
                aria-describedby={!enabled ? noticeId : undefined}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent-strong pl-7 pr-2 font-medium text-white shadow-glow transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
              >
                {status === "sending" ? labels.sending : labels.submit}
                <span className="grid size-10 place-items-center rounded-full bg-white/20">
                  {status === "sending" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  )}
                </span>
              </button>
              <p className="flex items-center gap-2 text-xs text-muted">
                <Lock className="size-3.5" aria-hidden="true" />
                {labels.privacy}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  "h-14 w-full rounded-2xl bg-white px-4 text-[0.98rem] text-ink outline-none ring-1 ring-line-strong transition placeholder:text-subtle hover:ring-ink/25 focus:ring-2 focus:ring-ink aria-invalid:ring-accent";

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: (id: string, describedBy?: string) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="ml-0.5 text-accent" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children(id, error ? errorId : undefined)}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ChipGroup({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-2.5 text-sm transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                checked ? "bg-ink font-medium text-white" : "bg-white text-body ring-1 ring-line-strong hover:ring-ink/30",
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                onClick={() => checked && onChange("")}
                className="sr-only"
              />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
