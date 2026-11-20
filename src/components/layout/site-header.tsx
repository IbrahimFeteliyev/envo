import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { getServices, getSlugMap } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { Header } from "./header";

/** Server wrapper: resolves locale data and hands plain props to the client header. */
export async function SiteHeader() {
  const { locale, t } = await getI18n();
  const services = getServices(locale).map((s) => ({
    id: s.id,
    title: s.shortTitle,
    text: s.navText,
    href: href(locale, "services", s.slug),
    icon: <Icon name={s.icon} className="size-5" />,
    tone: s.tone,
  }));

  return (
    <Header
      locale={locale}
      homeHref={href(locale, "home")}
      servicesHref={href(locale, "services")}
      contactHref={href(locale, "contact")}
      links={[
        { href: href(locale, "projects"), label: t.nav.projects },
        { href: href(locale, "about"), label: t.nav.about },
        { href: href(locale, "blog"), label: t.nav.blog },
        { href: href(locale, "contact"), label: t.nav.contact },
      ]}
      services={services}
      slugMap={getSlugMap()}
      contact={{ email: siteConfig.email, phone: siteConfig.phone, phoneHref: siteConfig.phoneHref }}
      labels={{
        services: t.nav.services,
        allServices: t.nav.allServices,
        startProject: t.cta.startProject,
        openMenu: t.nav.openMenu,
        closeMenu: t.nav.closeMenu,
        language: t.nav.language,
        megaTitle: t.nav.megaTitle,
        megaText: t.nav.megaText,
        megaCta: t.nav.megaCta,
        menu: t.nav.menu,
        home: t.nav.home,
        getInTouch: t.nav.getInTouch,
      }}
    />
  );
}
