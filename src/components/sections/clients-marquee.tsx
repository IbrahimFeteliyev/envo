import { clientLogos } from "@/content/meta";
import { cn } from "@/lib/utils";

function Mark({ type }: { type: (typeof clientLogos)[number]["mark"] }) {
  const common = "size-6 shrink-0";
  switch (type) {
    case "circle":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M7 18a5 5 0 1 1 1.6-9.74A6 6 0 0 1 20 11a3.5 3.5 0 0 1-.5 7H7Z" fill="currentColor" />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M2 9c3-3 5-3 8 0s5 3 8 0 4-2 4-2M2 16c3-3 5-3 8 0s5 3 8 0 4-2 4-2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M4 21V11a8 8 0 0 1 16 0v10h-5v-9a3 3 0 0 0-6 0v9z" fill="currentColor" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor" />
        </svg>
      );
    case "flame":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9Z" fill="currentColor" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="currentColor" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M20 4C9 4 4 9 4 16c0 2 1 4 1 4s2-7 9-10c-5 4-6 8-6 8s12 1 12-14Z" fill="currentColor" />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path d="M12 3 22 20H2z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function ClientsMarquee({ title, className }: { title: string; className?: string }) {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section className={cn("py-12 md:py-16", className)} aria-label={title}>
      <div className="container-x">
        <p className="text-center text-sm text-muted">{title}</p>
      </div>
      <div className="group mask-fade-x relative mt-8 overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-14 pr-14 [--marquee-duration:46s] group-hover:[animation-play-state:paused] md:gap-20 md:pr-20">
          {row.map((logo, i) => (
            <li
              key={`${logo.name}-${i}`}
              aria-hidden={i >= clientLogos.length ? "true" : undefined}
              className="flex items-center gap-2.5 whitespace-nowrap text-[1.35rem] font-semibold tracking-[-0.04em] text-ink/60 transition-colors duration-300 hover:text-ink"
            >
              <Mark type={logo.mark} />
              {logo.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
