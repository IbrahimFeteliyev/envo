"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { ArrowLeft, ChevronLeft, ChevronRight, Inbox, Search, X } from "lucide-react";
import s from "./course.module.css";
import { fmt, pad } from "./lib";
import { useCourse } from "./store";

export type Tone = "green" | "amber" | "red" | "blue" | "neutral";

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={clsx(s.badge, tone !== "neutral" && s[tone])}>{children}</span>;
}

export function Avatar({ n, size }: { n: number; size?: "sm" | "lg" }) {
  return (
    <span aria-hidden="true" className={clsx(s.avatar, size === "sm" && s.avatarSm, size === "lg" && s.avatarLg, s[`t${n % 5}`])}>
      {pad(n)}
    </span>
  );
}

export function Person({ n, name, sub, size }: { n: number; name: string; sub?: ReactNode; size?: "sm" | "lg" }) {
  return (
    <span className={s.person}>
      <Avatar n={n} size={size} />
      <span>
        <strong>{name}</strong>
        {sub && <small>{sub}</small>}
      </span>
    </span>
  );
}

export function PageHead({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className={s.pageHead}>
      <div>
        {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className={s.headActions}>{actions}</div>}
    </div>
  );
}

export function BackLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={s.backLink} onClick={onClick}>
      <ArrowLeft size={15} aria-hidden="true" />
      {label}
    </button>
  );
}

export function Card({ title, subtitle, action, children, className }: { title?: string; subtitle?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={clsx(s.card, className)}>
      {title && (
        <div className={s.cardHead}>
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, sub, icon, accent }: { label: string; value: ReactNode; sub?: ReactNode; icon: ReactNode; accent?: boolean }) {
  return (
    <div className={clsx(s.stat, accent && s.statAccent)}>
      <div className={s.statTop}>
        <span>{label}</span>
        <span className={s.statIcon} aria-hidden="true">
          {icon}
        </span>
      </div>
      <strong className={s.statValue}>{value}</strong>
      {sub && <span className={s.statSub}>{sub}</span>}
    </div>
  );
}

export function Progress({ value, label }: { value: number; label?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={s.progress}>
      {label && (
        <div className={s.progressHead}>
          <span>{label}</span>
          <strong>{v}%</strong>
        </div>
      )}
      <div className={s.track} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <span style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: { id: T; label: string; count?: number }[]; value: T; onChange: (id: T) => void; label: string }) {
  return (
    <div className={s.tabs} role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button key={tab.id} type="button" role="tab" aria-selected={value === tab.id} onClick={() => onChange(tab.id)}>
          {tab.label}
          {tab.count !== undefined && <span>{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className={s.search}>
      <Search size={16} aria-hidden="true" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </label>
  );
}

export function Select({ value, onChange, label, options }: { value: string; onChange: (v: string) => void; label: string; options: { value: string; label: string }[] }) {
  return (
    <select className={s.select} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Empty({ title, text, icon }: { title: string; text?: string; icon?: ReactNode }) {
  return (
    <div className={s.empty}>
      {icon ?? <Inbox size={28} aria-hidden="true" />}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </div>
  );
}

export interface Column<T> {
  label: string;
  render: (row: T) => ReactNode;
}

/** Table with an optional clickable row (the first cell holds a real button for keyboard users). */
export function DataTable<T>({ rows, columns, rowKey, onOpen, pageSize = 10, label }: { rows: T[]; columns: Column<T>[]; rowKey: (row: T) => string; onOpen?: (row: T) => void; pageSize?: number; label: string }) {
  const { copy } = useCourse();
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const p = Math.min(page, pages);
  if (!rows.length) return <Empty title={copy.common.noResults} text={copy.common.noResultsText} />;
  const visible = rows.slice((p - 1) * pageSize, p * pageSize);
  return (
    <>
      <div className={s.tableWrap}>
        <table className={s.table} aria-label={label}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.label} scope="col">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={rowKey(row)} className={onOpen ? s.clickRow : undefined} onClick={onOpen ? () => onOpen(row) : undefined}>
                {columns.map((c, i) => (
                  <td key={c.label}>
                    {i === 0 && onOpen ? (
                      <button
                        type="button"
                        className={s.rowBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpen(row);
                        }}
                      >
                        {c.render(row)}
                      </button>
                    ) : (
                      c.render(row)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className={s.pagination}>
          <span>{fmt(copy.common.showing, { from: (p - 1) * pageSize + 1, to: Math.min(p * pageSize, rows.length), total: rows.length })}</span>
          <div>
            <button type="button" aria-label={copy.common.prevPage} disabled={p === 1} onClick={() => setPage(p - 1)}>
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" aria-current={n === p ? "page" : undefined} onClick={() => setPage(n)}>
                {n}
              </button>
            ))}
            <button type="button" aria-label={copy.common.nextPage} disabled={p === pages} onClick={() => setPage(p + 1)}>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Native <dialog> modal: top layer, Esc to close, focus handled by the browser. */
export function Modal({ open, onClose, title, description, children }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();
  const { copy } = useCourse();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={s.modal}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={() => open && onClose()}
      onClick={(e) => {
        // Close on a backdrop click only (clicks inside the box, padding included, stay).
        const r = e.currentTarget.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (e.target === e.currentTarget && outside) onClose();
      }}
    >
      {open && (
        <>
          <div className={s.modalHead}>
            <div>
              <h2 id={titleId}>{title}</h2>
              {description && <p id={descId}>{description}</p>}
            </div>
            <button type="button" className={s.iconBtn} onClick={onClose} aria-label={copy.shell.close}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          {children}
        </>
      )}
    </dialog>
  );
}

export const Btn = ({ primary, small, full, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean; small?: boolean; full?: boolean }) => (
  <button type="button" {...props} className={clsx(s.btn, primary && s.btnPrimary, small && s.btnSmall, full && s.btnFull, className)} />
);

export const TextLink = ({ children, onClick, icon }: { children: ReactNode; onClick: () => void; icon?: ReactNode }) => (
  <button type="button" className={s.textLink} onClick={onClick}>
    {children}
    {icon}
  </button>
);
