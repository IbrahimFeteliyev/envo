import { s } from "./styles";

/** Generic wordmark ("Language school") with the Demo badge. No brand on purpose. */
export function Wordmark({ name, badge }: { name: string; badge: string }) {
  return (
    <>
      <span className={s.logoMark} aria-hidden="true">
        <svg viewBox="0 0 32 32" width="20" height="20">
          <path d="M6 7.5A3.5 3.5 0 0 1 9.5 4h13A3.5 3.5 0 0 1 26 7.5v9a3.5 3.5 0 0 1-3.5 3.5H14l-5.5 4.5V20h0A3.5 3.5 0 0 1 6 16.5z" fill="currentColor" />
          <circle cx="23" cy="23" r="5" fill="var(--ls-apricot)" />
        </svg>
      </span>
      <span className={s.logoText}>{name}</span>
      <span className={s.badge}>{badge}</span>
    </>
  );
}
