"use client";

import { clsx } from "clsx";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { fill } from "./content";
import { levelQuestions } from "./data";
import { useDemo } from "./demo-context";
import { s } from "./styles";

/** Five-question grammar check with a local result. Nothing is stored. */
export function LevelTest({ onTrial }: { onTrial: () => void }) {
  const { copy } = useDemo();
  const t = copy.level;
  const total = levelQuestions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const legendRef = useRef<HTMLLegendElement>(null);

  const q = levelQuestions[step];
  const score = answers.filter((answer, i) => answer === levelQuestions[i].answer).length;
  const verdict = score < 2 ? t.results[0] : score < 4 ? t.results[1] : t.results[2];

  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => legendRef.current?.focus({ preventScroll: true }));
  }

  if (finished) {
    return (
      <div
        ref={(el) => el?.focus({ preventScroll: true })}
        tabIndex={-1}
        role="status"
        style={{ outline: "none" }}
      >
        <p className={s.resultScore}>
          {score}
          <span className={s.resultScoreLabel}>{fill(t.scoreLabel, { total })}</span>
        </p>
        <h3 className={s.resultTitle}>{verdict}</h3>
        <p className={s.dialogText}>{t.resultText}</p>
        <div className={s.resultActions}>
          <button type="button" className={`${s.button} ${s.coral}`} onClick={onTrial}>
            {t.trial} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={s.textLink}
            onClick={() => {
              setAnswers([]);
              setFinished(false);
              go(0);
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            {t.restart}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className={s.dialogText}>{t.intro}</p>
      <div className={s.testProgress} aria-hidden="true">
        <span className={s.testProgressBar} style={{ width: `${((step + 1) / total) * 100}%` }} />
      </div>
      <p className={s.testStep} aria-live="polite">
        {fill(t.step, { n: step + 1, total })}
      </p>
      <fieldset className={s.fieldset}>
        <legend ref={legendRef} tabIndex={-1} className={s.legend} style={{ outline: "none" }} lang="en">
          {q.question}
        </legend>
        <div className={s.options}>
          {q.options.map((option, i) => {
            const selected = answers[step] === i;
            return (
              <label key={`${step}-${option}`} className={clsx(s.answer, selected && s.answerSelected)}>
                <input
                  type="radio"
                  name={`level-question-${step}`}
                  value={i}
                  checked={selected}
                  onChange={() =>
                    setAnswers((old) => {
                      const next = [...old];
                      next[step] = i;
                      return next;
                    })
                  }
                />
                <span lang="en">{option}</span>
                {selected && <Check size={16} aria-hidden="true" />}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className={s.testNav}>
        <button type="button" className={s.textLink} disabled={step === 0} onClick={() => go(step - 1)}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back}
        </button>
        <button
          type="button"
          className={`${s.button} ${s.navyBtn}`}
          disabled={answers[step] === undefined}
          onClick={() => (step === total - 1 ? setFinished(true) : go(step + 1))}
        >
          {step === total - 1 ? t.finish : t.next}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
