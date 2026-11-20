import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CopyLinkButton, Toc } from "@/components/blog/article-tools";
import { headingsOf, PostBody } from "@/components/blog/post-body";
import { PostCard } from "@/components/cards/post-card";
import { ReadingProgress } from "@/components/motion/scroll-effects";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { AccentText } from "@/components/ui/accent-text";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { LinkedinIcon } from "@/components/ui/social-icons";
import { PostCover, TeamPortrait } from "@/components/visuals/post-cover";
import { getPost, getPosts, getSlugsFor, getTeamMember } from "@/content";
import { isLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { articleSchema, JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const locale = await rootLocale();
  return getPosts(isLocale(locale) ? locale : "az").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(locale, slug);
  if (!post) return {};
  const author = getTeamMember(locale, post.author);
  return buildMetadata({
    locale,
    route: "blog",
    slugs: getSlugsFor("blog", post.id),
    title: post.title,
    description: post.metaDescription,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    authors: author ? [author.name] : undefined,
    keywords: post.tags,
  });
}

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default async function PostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const post = getPost(locale, slug);
  if (!post) notFound();

  const bp = t.blogPost;
  const author = getTeamMember(locale, post.author);
  const url = href(locale, "blog", post.slug);
  const shareUrl = absoluteUrl(url);
  const toc = headingsOf(post.body);
  const all = getPosts(locale).filter((p) => p.id !== post.id);
  const related = [...all.filter((p) => p.category === post.category), ...all.filter((p) => p.category !== post.category)].slice(0, 3);

  const share = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
    { label: "X", href: `https://x.com/intent/post?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
    { label: "Telegram", href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}` },
  ];

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="pb-12 pt-32 md:pt-40">
          <div className="container-x">
            <div className="fade-up" style={i(0)}>
              <Breadcrumbs
                label={t.common.breadcrumb}
                items={[
                  { name: t.nav.home, href: href(locale, "home") },
                  { name: t.nav.blog, href: href(locale, "blog") },
                  { name: post.title, href: url },
                ]}
              />
            </div>
            <div className="mx-auto mt-12 max-w-4xl text-center">
              <div className="fade-up flex flex-wrap items-center justify-center gap-3 text-sm text-muted" style={i(0)}>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-hover ring-1 ring-accent-muted">
                  {post.categoryLabel}
                </span>
                <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                <span aria-hidden="true">·</span>
                <span>
                  {post.readingMinutes} {t.common.minRead}
                </span>
              </div>
              <h1 className="mt-7 text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-ink">
                <span className="line-mask">
                  <span style={i(1)}>{post.title}</span>
                </span>
              </h1>
              <p className="fade-up text-lead mx-auto mt-6 max-w-2xl text-muted" style={i(2)}>
                {post.excerpt}
              </p>
              {author && (
                <div className="fade-up mt-8 inline-flex items-center gap-3 text-left" style={i(3)}>
                  <TeamPortrait name={author.name} hue={author.hue} className="size-11 rounded-full" />
                  <span>
                    <span className="block text-sm font-semibold text-ink">{author.name}</span>
                    <span className="block text-sm text-muted">{author.role}</span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="fade-up px-3 md:px-5" style={i(4)}>
          <PostCover cover={post.cover} className="mx-auto aspect-[16/9] max-w-[86rem] rounded-[2.5rem] md:aspect-[21/9]" />
        </div>

        <div className="container-x mt-16 grid gap-12 md:mt-20 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32 space-y-10">
              <Toc items={toc} title={bp.toc} />
              <div>
                <p className="eyebrow text-subtle">{bp.share}</p>
                <div className="mt-4">
                  <CopyLinkButton url={shareUrl} label={bp.copyLink} copiedLabel={bp.copied} />
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-5">
            <PostBody blocks={post.body} />

            <ul className="mt-14 flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-mist px-3.5 py-1.5 text-sm text-body ring-1 ring-line">
                  #{tag}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-line py-6">
              <span className="mr-2 text-sm font-medium text-ink">{bp.share}:</span>
              {share.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-body ring-1 ring-line transition hover:bg-ink hover:text-white hover:ring-ink"
                >
                  {s.label}
                </a>
              ))}
              <CopyLinkButton url={shareUrl} label={bp.copyLink} copiedLabel={bp.copied} />
            </div>

            {author && (
              <div className="mt-10 flex flex-col gap-5 rounded-[1.75rem] bg-mist p-6 ring-1 ring-line sm:flex-row sm:items-center md:p-8">
                <TeamPortrait name={author.name} hue={author.hue} className="size-20 shrink-0 rounded-2xl" />
                <div className="flex-1">
                  <p className="eyebrow text-subtle">{bp.writtenBy}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{author.name}</p>
                  <p className="text-sm text-muted">{author.role}</p>
                  <p className="mt-2 text-body">{author.bio}</p>
                </div>
                {author.linkedin && (
                  <a href={author.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${author.name} — LinkedIn`} className="grid size-11 place-items-center self-start rounded-full bg-white ring-1 ring-line transition hover:bg-ink hover:text-white">
                    <LinkedinIcon className="size-4" />
                  </a>
                )}
              </div>
            )}

            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-ink p-8 text-white md:flex-row md:items-center">
              <div>
                <p className="text-xl font-semibold tracking-[-0.02em]">{bp.ctaTitle}</p>
                <p className="mt-1 text-white/60">{bp.ctaText}</p>
              </div>
              <ButtonLink href={href(locale, "contact")} variant="accent" arrow>
                {t.cta.startProject}
              </ButtonLink>
            </div>

            <Link href={href(locale, "blog")} className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {bp.back}
            </Link>
          </div>
        </div>
      </article>

      <section className="py-20 md:py-28" aria-labelledby="related-title">
        <div className="container-x">
          <h2 id="related-title" className="text-h2">
            <AccentText text={bp.relatedTitle} />
          </h2>
          <Stagger className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <StaggerItem key={p.id}>
                <PostCard post={p} locale={locale} minRead={t.common.minRead} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBlock />
      <JsonLd data={articleSchema(post, url, locale, author)} />
    </>
  );
}
