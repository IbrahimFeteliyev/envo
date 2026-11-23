import Link from "next/link";
import { PostCover } from "@/components/visuals/post-cover";
import type { Post } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { cn, formatDate } from "@/lib/utils";

export function PostCard({
  post,
  locale,
  minRead,
  className,
  size = "md",
  headingLevel: Heading = "h3",
}: {
  post: Post;
  locale: Locale;
  minRead: string;
  className?: string;
  size?: "md" | "lg";
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className={cn("group", className)}>
      <Link href={href(locale, "blog", post.slug)} className="block rounded-[1.5rem] outline-offset-4">
        <div className="overflow-hidden rounded-[1.5rem] ring-1 ring-black/[0.05]">
          <PostCover
            cover={post.cover}
            sizes={size === "lg" ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"}
            className={cn(
              "w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]",
              size === "lg" ? "aspect-[16/10] lg:aspect-[16/9]" : "aspect-[16/10]",
            )}
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink">{post.categoryLabel}</span>
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span aria-hidden="true">·</span>
          <span>
            {post.readingMinutes} {minRead}
          </span>
        </div>
        <Heading
          className={cn(
            "mt-3 font-semibold tracking-[-0.025em] text-ink",
            size === "lg" ? "text-[1.6rem] leading-tight md:text-[2rem]" : "text-[1.25rem] leading-snug",
          )}
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">
            {post.title}
          </span>
        </Heading>
        <p className={cn("mt-2.5 text-muted", size === "lg" ? "line-clamp-3 text-lead" : "line-clamp-2")}>{post.excerpt}</p>
      </Link>
    </article>
  );
}
