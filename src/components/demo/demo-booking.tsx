"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Interactive booking widget of a sample website. Visitors can try the
 * selection flow; "confirming" never sends anything — it explains that this is
 * a demo and links to the real Envo demo request.
 */
export function DemoBooking({
  title,
  text,
  groups,
  submit,
  notice,
  requestLabel,
  requestHref,
}: {
  title: string;
  text: string;
  groups: { label: string; options: string[] }[];
  submit: string;
  notice: string;
  requestLabel: string;
  requestHref: string;
}) {
  const [picked, setPicked] = useState<Record<number, string>>(() =>
    Object.fromEntries(groups.map((g, i) => [i, g.options[0]])),
  );
  const [shown, setShown] = useState(false);
  const id = useId();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShown(true);
  };

  return (
    <section id="booking" className="px-3 @3xl:px-5" aria-labelledby={`${id}-title`}>
      <div className="mx-auto grid max-w-[82rem] gap-10 overflow-hidden rounded-[2.5rem] bg-(--d-brand) px-5 py-14 text-(--d-on-brand) @3xl:px-12 @4xl:grid-cols-[1fr_1.15fr] @4xl:items-center @4xl:py-20">
        <div className="max-w-md">
          <h2 id={`${id}-title`} className="text-[clamp(2rem,4.4cqw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {title}
          </h2>
          <p className="mt-4 text-lg opacity-80">{text}</p>
        </div>

        <form onSubmit={onSubmit} className="rounded-[2rem] bg-(--d-card) p-5 text-(--d-ink) shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] @3xl:p-7" aria-label={title}>
          <div className="space-y-6">
            {groups.map((group, gi) => (
              <fieldset key={group.label}>
                <legend className="mb-3 text-sm font-medium">{group.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const checked = picked[gi] === option;
                    return (
                      <label
                        key={option}
                        className={cn(
                          "cursor-pointer rounded-full px-4 py-2.5 text-sm transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--d-brand)",
                          checked ? "bg-(--d-brand) font-medium text-(--d-on-brand)" : "bg-(--d-soft) text-(--d-ink) hover:opacity-80",
                        )}
                      >
                        <input
                          type="radio"
                          name={`${id}-${gi}`}
                          value={option}
                          checked={checked}
                          onChange={() => {
                            setPicked((p) => ({ ...p, [gi]: option }));
                            setShown(false);
                          }}
                          className="sr-only"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <button
            type="submit"
            className="mt-7 inline-flex h-13 w-full items-center justify-center rounded-full bg-(--d-ink) px-6 font-medium text-(--d-surface) transition-opacity hover:opacity-90"
          >
            {submit}
          </button>

          <div aria-live="polite">
            <AnimatePresence initial={false}>
              {shown && (
                <m.div
                  key="notice"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-[1.25rem] bg-(--d-soft) p-4 text-sm">
                    <p className="flex items-start gap-2.5">
                      <Info className="mt-0.5 size-4 shrink-0 text-(--d-brand)" aria-hidden="true" />
                      {notice}
                    </p>
                    <Link href={requestHref} className="mt-3 inline-flex items-center gap-1.5 pl-6.5 font-medium underline underline-offset-4">
                      {requestLabel}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>
    </section>
  );
}
