/**
 * Global brand + contact settings.
 *
 * Only information confirmed by Envo belongs here. Every contact field is
 * `null` until Envo confirms it — components hide a channel, a schema field or
 * a link whose value is `null`, so nothing unconfirmed reaches the page,
 * metadata or structured data.
 */

export interface SiteAddress {
  street: string;
  city: string;
  postalCode?: string;
  /** ISO 3166-1 alpha-2, e.g. "AZ". */
  country: string;
  mapUrl?: string;
}

export interface SiteConfig {
  name: string;
  /** Registered legal name (e.g. "Envo MMC"). `null` until confirmed. */
  legalName: string | null;
  /** Public base URL. Set `NEXT_PUBLIC_SITE_URL` to the confirmed production domain. */
  url: string;
  /** True only when `NEXT_PUBLIC_SITE_URL` is set, so the domain can be printed (e.g. on OG images). */
  hasConfirmedDomain: boolean;
  email: string | null;
  phone: string | null;
  /** `tel:` link for `phone`, e.g. "tel:+994000000000". */
  phoneHref: string | null;
  /** Full WhatsApp link, e.g. "https://wa.me/994000000000". */
  whatsapp: string | null;
  address: SiteAddress | null;
  socials: Partial<Record<"linkedin" | "instagram" | "behance" | "github", string>>;
}

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig: SiteConfig = {
  name: "Envo",
  legalName: null,
  url: (configuredUrl || "http://localhost:3000").replace(/\/$/, ""),
  hasConfirmedDomain: Boolean(configuredUrl),
  email: null,
  phone: null,
  phoneHref: null,
  whatsapp: null,
  address: null,
  socials: {},
};
