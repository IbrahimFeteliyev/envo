import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo, LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { socialIcons, socialLabels } from "@/components/ui/social-icons";
import { siteConfig } from "@/config/site";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { briefHref, href } from "@/i18n/routing";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const { locale, t } = await getI18n();
  const services = getServices(locale);
  const year = await currentYear();
  const { email, phone, phoneHref, whatsapp, address, socials } = siteConfig;
  const socialKeys = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((key) => socials[key]);
  const hasDirectContact = Boolean(email || (phone && phoneHref) || whatsapp || address);

  const company = [
    { label: t.nav.demos, href: href(locale, "demos") },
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
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(locale, "contact")} arrow>
                {t.cta.startProject}
              </ButtonLink>
              <ButtonLink href={href(locale, "demos")} variant="secondary">
                {t.cta.viewDemos}
              </ButtonLink>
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
            {/* Only channels confirmed in siteConfig are listed; the brief form always works as a route. */}
            <div className="mt-6 space-y-3.5">
              {!hasDirectContact && <p className="max-w-xs text-[0.95rem] text-body">{t.footer.contactText}</p>}
              <Link href={briefHref(locale)} className="group inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-ink">
                {t.footer.briefLink}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              {hasDirectContact && (
                <address className="space-y-3.5 not-italic">
                  {email && (
                    <a href={`mailto:${email}`} className="flex items-center gap-2.5 text-[0.95rem] text-body hover:text-ink">
                      <Mail className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      {email}
                    </a>
                  )}
                  {phone && phoneHref && (
                    <a href={phoneHref} className="flex items-center gap-2.5 text-[0.95rem] text-body hover:text-ink">
                      <Phone className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      {phone}
                    </a>
                  )}
                  {whatsapp && (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-[0.95rem] text-body hover:text-ink">
                      <MessageCircle className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      WhatsApp
                    </a>
                  )}
                  {address && (
                    <p className="flex items-start gap-2.5 text-[0.95rem] text-body">
                      <MapPin className="mt-1 size-4 shrink-0 text-subtle" aria-hidden="true" />
                      {[address.street, address.city, address.postalCode].filter(Boolean).join(", ")}
                    </p>
                  )}
                </address>
              )}
            </div>
            {socialKeys.length > 0 && (
              <ul className="mt-6 flex gap-2" aria-label={t.footer.follow}>
                {socialKeys.map((key) => {
                  const SocialIcon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a
                        href={socials[key]}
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
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-strong/70 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName ?? siteConfig.name}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-2">
            <LogoMark className="size-3.5 text-ink" />
            {t.footer.disciplines}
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
          {siteConfig.name.toLowerCase()}
        </p>
      </div>
    </footer>
  );
}
