"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { subscribeNewsletter } from "@/lib/leads";

export function NewsletterForm({
  placeholder,
  cta,
  success,
  error,
}: {
  placeholder: string;
  cta: string;
  success: string;
  error: string;
}) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
    setState("loading");
    const ok = await subscribeNewsletter(email);
    setState(ok ? "done" : "error");
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <m.p
            key="done"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex h-14 items-center gap-3 rounded-full bg-white px-5 text-sm font-medium text-ink ring-1 ring-line"
            role="status"
          >
            <span className="grid size-6 place-items-center rounded-full bg-mint text-mint-ink">
              <Check className="size-3.5" aria-hidden="true" />
            </span>
            {success}
          </m.p>
        ) : (
          <m.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -6 }} className="relative">
            <label htmlFor="newsletter-email" className="sr-only">
              {placeholder}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={placeholder}
              aria-invalid={state === "error"}
              aria-describedby={state === "error" ? "newsletter-error" : undefined}
              onChange={() => state === "error" && setState("idle")}
              className="h-14 w-full rounded-full bg-white pl-5 pr-36 text-[0.95rem] text-ink ring-1 ring-line outline-none transition placeholder:text-subtle focus:ring-2 focus:ring-ink aria-invalid:ring-accent"
            />
            <button
              type="submit"
              disabled={state === "loading"}
              className="group absolute right-1.5 top-1.5 flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-white transition hover:bg-ink-soft disabled:opacity-70"
            >
              {cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            {state === "error" && (
              <p id="newsletter-error" className="mt-2 pl-5 text-xs text-accent" role="alert">
                {error}
              </p>
            )}
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
