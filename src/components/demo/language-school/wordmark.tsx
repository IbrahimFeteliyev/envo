import { MessagesSquare } from "lucide-react";
import { s } from "./styles";

/** Generic wordmark ("Language school") with the Demo badge. No brand on purpose. */
export function Wordmark({ name, badge }: { name: string; badge: string }) {
  return (
    <>
      <span className={s.logoMark} aria-hidden="true">
        <MessagesSquare size={19} strokeWidth={2.2} />
      </span>
      <span className={s.logoText}>{name}</span>
      <span className={s.badge}>{badge}</span>
    </>
  );
}
