import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PostCard } from "@/components/cards/post-card";
import { PostCover } from "@/components/visuals/post-cover";
import { formatDate } from "@/lib/utils";
import { FilterGrid } from "@/components/motion/filter-grid";
import { Reveal } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/sections/cta-block";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { getPostCategories, getPosts } from "@/content";
import type { PostCategory } from "@/content/types";
import { isLocale } from "@/i18n/config";
import { getDictionary, getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { itemListSchema, JsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return buildMetadata({ locale, route: "blog", title: t.meta.blog.title, description: t.meta.blog.description });
}

export default async function BlogPage() {
  const { locale, t } = await getI18n();
  const posts = getPosts(locale);
  const categories = getPostCategories(locale);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.id !== featured.id);
  const usedCategories = Array.from(new Set(rest.map((p) => p.category))) as PostCategory[];

  return (
    <>
      <PageHero
        eyebrow={t.blogPage.eyebrow}
        title={t.blogPage.title}
        subtitle={t.blogPage.subtitle}
        crumbLabel={t.common.breadcrumb}
        crumbs={[
          { name: t.nav.home, href: href(locale, "home") },
          { name: t.nav.blog, href: href(locale, "blog") },
        ]}
      />

      <section className="pb-8" aria-label={t.blogPage.featured}>
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-6 text-subtle">{t.blogPage.featured}</p>
            <Link href={href(locale, "blog", featured.slug)} className="group grid items-center gap-8 rounded-[2rem] lg:grid-cols-[1.3fr_1fr] lg:gap-14">
              <div className="overflow-hidden rounded-[2rem] ring-1 ring-black/[0.05]">
                <PostCover
                  cover={featured.cover}
                  className="aspect-[16/10] w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-hover ring-1 ring-accent-muted">
                    {featured.categoryLabel}
                  </span>
                  <time dateTime={featured.date}>{formatDate(featured.date, locale)}</time>
                  <span aria-hidden="true">·</span>
                  <span>
                    {featured.readingMinutes} {t.common.minRead}
                  </span>
                </div>
                <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.04em] text-ink md:text-[2.6rem]">
                  {featured.title}
                </h2>
                <p className="text-lead mt-5 text-muted">{featured.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-medium text-ink">
                  {t.cta.readArticle}
                  <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <Section className="pt-16!">
        <div className="container-x">
          <h2 className="sr-only">{t.blogPage.latest}</h2>
          <FilterGrid
            label={t.blogPage.filterLabel}
            allLabel={t.common.all}
            filters={usedCategories.map((c) => ({
              value: c,
              label: categories[c],
              count: rest.filter((p) => p.category === c).length,
            }))}
            className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
            items={rest.map((post) => ({
              id: post.id,
              group: post.category,
              node: <PostCard post={post} locale={locale} minRead={t.common.minRead} headingLevel="h3" />,
            }))}
          />

          <Reveal className="mt-24 grid items-center gap-8 rounded-[2rem] bg-mist p-8 ring-1 ring-line md:grid-cols-2 md:p-12">
            <div>
              <p className="text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">{t.footer.newsletterTitle}</p>
              <p className="mt-2 text-muted">{t.footer.newsletterText}</p>
            </div>
            <NewsletterForm
              placeholder={t.footer.newsletterPlaceholder}
              cta={t.footer.newsletterCta}
              success={t.footer.newsletterSuccess}
              error={t.contact.form.errors.email}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBlock />
      <JsonLd
        data={itemListSchema(
          t.nav.blog,
          posts.map((p) => ({ name: p.title, href: href(locale, "blog", p.slug) })),
        )}
      />
    </>
  );
}
