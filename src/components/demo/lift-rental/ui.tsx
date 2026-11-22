import { Truck } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { s } from "./styles";

/** Marks an element for the scroll reveal (see `reveal-observer.tsx`). */
export function reveal(delay = 0) {
  return {
    "data-lr-reveal": "",
    style: { "--lr-reveal-delay": `${delay}ms` } as CSSProperties,
  };
}

export function Wordmark({ brand, badge, className = "" }: { brand: string; badge: string; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-(--lr-gold-3)/40 text-(--lr-gold-3)">
        <Truck className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className={`${s.display} text-[15px] leading-tight font-semibold tracking-tight text-(--lr-ink)`}>{brand}</span>
      <span className="rounded-full bg-(--lr-gold)/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-(--lr-gold-3) uppercase ring-1 ring-(--lr-gold)/50">
        {badge}
      </span>
    </span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-(--lr-gold-3) uppercase ${className}`}>
      <span className="h-px w-8 bg-(--lr-gold)" aria-hidden="true" />
      {children}
    </p>
  );
}

/**
 * Section heading. `id` goes on the heading block (not the section) so anchor
 * jumps land on the title, clear of the Envo bar and our sticky header.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  titleId,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  titleId?: string;
}) {
  return (
    <div id={id} className={`${s.anchor} max-w-3xl`}>
      <div {...reveal()}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2
        id={titleId}
        {...reveal(80)}
        className={`${s.display} mt-5 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-(--lr-ink) md:text-6xl`}
      >
        {title}
      </h2>
      {lead && (
        <p {...reveal(160)} className="mt-6 max-w-2xl text-lg leading-relaxed text-(--lr-stone)">
          {lead}
        </p>
      )}
    </div>
  );
}
