import { siteConfig } from "@/config/site";
import { localeMeta, type Locale } from "@/i18n/config";
import type { Faq, Post, Service } from "@/content/types";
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

/**
 * Organization data. Only fields confirmed in `siteConfig` are emitted —
 * legal name, contacts, address and social profiles appear once they are set.
 */
export function organizationSchema(locale: Locale, description: string): Schema {
  const { legalName, email, phone, address, socials } = siteConfig;
  const sameAs = Object.values(socials).filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    ...(legalName ? { legalName } : {}),
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    description,
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    ...(address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: address.street,
            addressLocality: address.city,
            ...(address.postalCode ? { postalCode: address.postalCode } : {}),
            addressCountry: address.country,
          },
        }
      : {}),
    ...(email || phone
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              ...(email ? { email } : {}),
              ...(phone ? { telephone: phone } : {}),
              availableLanguage: ["az", "en", "ru"],
            },
          ],
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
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

/** Service description without prices or service-area claims. */
export function serviceSchema(service: Service, url: string, locale: Locale): Schema {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(url)}#service`,
    name: service.title,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    url: absoluteUrl(url),
    provider: { "@id": ORG_ID },
    inLanguage: localeMeta[locale].htmlLang,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.features.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f.title, description: f.text },
      })),
    },
  };
}

/** Blog posts are published by the organisation (no individual authors are confirmed). */
export function articleSchema(post: Post, url: string, locale: Locale): Schema {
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
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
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
