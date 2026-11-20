import { PostCard } from "@/components/cards/post-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { getPosts } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";

export async function BlogPreview() {
  const { locale, t } = await getI18n();
  const posts = getPosts(locale).slice(0, 3);

  return (
    <Section id="insights" className="defer-render pt-8! md:pt-12!">
      <div className="container-x">
        <SectionHeader
          eyebrow={t.home.blog.eyebrow}
          title={t.home.blog.title}
          subtitle={t.home.blog.subtitle}
          action={
            <ButtonLink href={href(locale, "blog")} variant="secondary" arrow>
              {t.cta.allPosts}
            </ButtonLink>
          }
        />
        <Stagger className="mt-14 grid gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.id}>
              <PostCard post={post} locale={locale} minRead={t.common.minRead} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
