import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders copy where *wrapped words* become the italic serif accent.
 * Keeps translations simple: translators only move the asterisks.
 */
export function AccentText({ text, accentClassName }: { text: string; accentClassName?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={cn("serif-accent", accentClassName)}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function plain(text: string) {
  return text.replace(/\*/g, "");
}
