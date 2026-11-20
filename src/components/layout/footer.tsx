import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo, LogoMark } from "@/components/brand/logo";
import { socialIcons, socialLabels } from "@/components/ui/social-icons";
import { siteConfig } from "@/config/site";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { NewsletterForm } from "./newsletter-form";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const { locale, t } = await getI18n();
  const services = getServices(locale);
  const year = await currentYear();

  const company = [
    { label: t.nav.projects, href: href(locale, "projects") },
    { label: t.nav.about, href: href(locale, "about") },
    { label: t.nav.blog, href: href(locale, "blog") },
    { label: t.nav.contact, href: href(locale, "contact") },
  ];

  return (
    <footer className="defer-render relative mt-8 overflow-hidden bg-mist pt-20 md:pt-28" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        {siteConfig.name}
      </h2>
      <div className="container-x relative z-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-lead text-muted">{t.footer.tagline}</p>
            <div className="mt-10 max-w-md">
              <p className="font-medium text-ink">{t.footer.newsletterTitle}</p>
              <p className="mt-1 text-sm text-muted">{t.footer.newsletterText}</p>
              <div className="mt-4">
                <NewsletterForm
                  placeholder={t.footer.newsletterPlaceholder}
                  cta={t.footer.newsletterCta}
                  success={t.footer.newsletterSuccess}
                  error={t.contact.form.errors.email}
                />
              </div>
            </div>
          </div>

          <nav className="lg:col-span-2 lg:col-start-6" aria-label={t.footer.services}>
            <p className="eyebrow text-subtle">{t.footer.services}</p>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={href(locale, "services", s.slug)}
                    className="group inline-flex items-center gap-1.5 text-[0.95rem] text-body transition-colors hover:text-ink"
                  >
                    {s.shortTitle}
                    <ArrowUpRight
                      className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label={t.footer.company}>
            <p className="eyebrow text-subtle">{t.footer.company}</p>
            <ul className="mt-6 space-y-3.5">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[0.95rem] text-body transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-subtle">{t.footer.contact}</p>
            <address className="mt-6 space-y-3.5 not-italic">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 text-[0.95rem] text-body hover:text-ink">
                <Mail className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a href={siteConfig.phoneHref} className="flex items-center gap-2.5 text-[0.95rem] text-body hover:text-ink">
                <Phone className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <p className="flex items-start gap-2.5 text-[0.95rem] text-body">
                <MapPin className="mt-1 size-4 shrink-0 text-subtle" aria-hidden="true" />
                {t.contact.address}
              </p>
            </address>
            <ul className="mt-6 flex gap-2" aria-label={t.footer.follow}>
              {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((key) => {
                const SocialIcon = socialIcons[key];
                return (
                  <li key={key}>
                    <a
                      href={siteConfig.socials[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[key]}
                      className="grid size-10 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
                    >
                      <SocialIcon className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-strong/70 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-2">
            <LogoMark className="size-3.5 text-ink" />
            {t.footer.madeIn}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 font-medium text-ink hover:text-accent">
            {t.footer.backToTop}
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Giant cropped wordmark */}
      <div aria-hidden="true" className="pointer-events-none relative -mt-4 select-none overflow-hidden">
        <p className="container-x translate-y-[22%] bg-gradient-to-b from-ink/[0.09] to-ink/0 bg-clip-text text-center text-[27vw] font-semibold leading-[0.8] tracking-[-0.075em] text-transparent">
          naxis
        </p>
      </div>
    </footer>
  );
}
