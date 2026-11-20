import { Lightbulb } from "lucide-react";
import type { PostBlock } from "@/content/types";
import { slugify } from "@/lib/utils";

export function headingsOf(blocks: PostBlock[]) {
  return blocks
    .filter((b): b is Extract<PostBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text }));
}

/** Renders structured article blocks as semantic HTML. */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="prose-article">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className={i === 0 ? "text-[1.3rem] leading-[1.65] text-ink" : undefined}>
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2 key={i} id={slugify(block.text)} className="scroll-mt-32">
                {block.text}
              </h2>
            );
          case "h3":
            return <h3 key={i}>{block.text}</h3>;
          case "ul":
            return (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <figure key={i} className="my-12! border-l-2 border-accent pl-6 md:pl-8">
                <blockquote className="text-[1.5rem] font-medium leading-snug tracking-[-0.025em] text-ink md:text-[1.8rem]">
                  “{block.text}”
                </blockquote>
                {block.cite && <figcaption className="mt-4 text-sm text-muted">— {block.cite}</figcaption>}
              </figure>
            );
          case "callout":
            return (
              <aside key={i} className="my-10! flex gap-4 rounded-[1.5rem] bg-accent-soft p-6 ring-1 ring-accent-muted md:p-7">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-white">
                  <Lightbulb className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-ink">{block.title}</p>
                  <p className="mt-1 text-[1.02rem] leading-relaxed text-body">{block.text}</p>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
