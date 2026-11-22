"use client";

import { clsx } from "clsx";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useDemo } from "./demo-context";
import { s } from "./styles";

/** Single-open accordion; the first answer starts open. */
export function FaqList() {
  const { copy } = useDemo();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={s.faqList}>
      {copy.faq.items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={clsx(s.faqItem, isOpen && s.faqItemOpen)}>
            <h3>
              <button
                type="button"
                id={`ls-faq-q-${i}`}
                className={s.faqQuestion}
                aria-expanded={isOpen}
                aria-controls={`ls-faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <Plus className={s.faqIcon} size={20} aria-hidden="true" />
              </button>
            </h3>
            <div id={`ls-faq-a-${i}`} role="region" aria-labelledby={`ls-faq-q-${i}`} className={s.faqAnswer} inert={!isOpen}>
              <div className={s.faqAnswerInner}>
                <p className={s.faqAnswerText}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
