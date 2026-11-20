import { siteConfig } from "@/config/site";
import { localeMeta, type Locale } from "@/i18n/config";
import type { Faq, Post, Project, Service, TeamMember } from "@/content/types";
import { absoluteUrl } from "./utils";

type Schema = Record<string, unknown>;

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Render one or more schema.org objects as JSON-LD (escaped against XSS). */
export function JsonLd({ data }: { data: Schema | Schema[] }) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationSchema(locale: Locale, description: string, address: string): Schema {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    description,
    foundingDate: String(siteConfig.foundingYear),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        availableLanguage: ["az", "en", "ru"],
      },
    ],
    sameAs: Object.values(siteConfig.socials),
    inLanguage: localeMeta[locale].htmlLang,
  };
}

export function websiteSchema(description: string): Schema {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description,
    publisher: { "@id": ORG_ID },
    inLanguage: ["az", "en", "ru"],
  };
}

export function localBusinessSchema(locale: Locale, address: string, description: string): Schema {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl("/icon.svg"),
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "$$$",
    description,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.address.lat, longitude: siteConfig.address.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    parentOrganization: { "@id": ORG_ID },
    inLanguage: localeMeta[locale].htmlLang,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]): Schema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqSchema(faqs: Faq[]): Schema {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(service: Service, url: string, locale: Locale): Schema {
  const price = Number(service.pricing.from.replace(/[^\d]/g, ""));
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(url)}#service`,
    name: service.title,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    url: absoluteUrl(url),
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Country", name: "Azerbaijan" }, "Worldwide"],
    inLanguage: localeMeta[locale].htmlLang,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.features.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f.title, description: f.text },
      })),
    },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "AZN" },
          },
        }
      : {}),
  };
}

export function articleSchema(post: Post, url: string, locale: Locale, author?: TeamMember): Schema {
  return {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(url)}#article`,
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(`${url}/opengraph-image`),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: localeMeta[locale].htmlLang,
    mainEntityOfPage: absoluteUrl(url),
    keywords: post.tags.join(", "),
    articleSection: post.categoryLabel,
    wordCount: post.body
      .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : ""))
      .join(" ")
      .split(/\s+/).length,
    author: author
      ? { "@type": "Person", name: author.name, jobTitle: author.role, worksFor: { "@id": ORG_ID } }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function projectSchema(project: Project, url: string, locale: Locale): Schema {
  return {
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(url)}#work`,
    name: project.title,
    description: project.metaDescription,
    url: absoluteUrl(url),
    image: absoluteUrl(`${url}/opengraph-image`),
    dateCreated: String(project.year),
    creator: { "@id": ORG_ID },
    about: project.industry,
    keywords: project.stack.join(", "),
    inLanguage: localeMeta[locale].htmlLang,
    sourceOrganization: { "@type": "Organization", name: project.client },
  };
}

export function itemListSchema(name: string, items: { name: string; href: string }[]): Schema {
  return {
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.href),
    })),
  };
}
