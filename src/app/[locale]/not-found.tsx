import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { AccentText } from "@/components/ui/accent-text";
import { Eyebrow } from "@/components/ui/section";
import { PatternField } from "@/components/visuals/pattern";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";

export default async function NotFound() {
  const { locale, t } = await getI18n();
  const n = t.notFound;
  // Renders inside the root layout only (it replaces the (site)/(demo) subtree), so it adds the site chrome itself.
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative">
    <section className="relative overflow-hidden pb-24 pt-36 md:pt-44">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>{n.eyebrow}</Eyebrow>
          <h1 className="text-h1 mt-6">
            <AccentText text={n.title} accentClassName="text-accent" />
          </h1>
          <p className="text-lead mt-6 max-w-lg text-muted">{n.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={href(locale, "home")} arrow>
              {n.home}
            </ButtonLink>
            <ButtonLink href={href(locale, "contact")} variant="secondary">
              {n.contact}
            </ButtonLink>
          </div>
        </div>
        <div className="relative rounded-[2.5rem] bg-mist p-8 md:p-12" aria-hidden="true">
          <PatternField cols={8} rows={6} />
          <span className="absolute inset-0 grid place-items-center text-[7rem] font-semibold tracking-[-0.08em] text-ink mix-blend-difference md:text-[10rem]">
            <span className="text-white">404</span>
          </span>
        </div>
      </div>
    </section>
      </main>
      <Footer />
    </>
  );
}
