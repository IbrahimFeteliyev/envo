/**
 * Global brand + contact settings. Brand name, contacts and socials are
 * placeholders — change them here and they update across the whole site,
 * metadata and structured data.
 */
export const siteConfig = {
  name: "Naxis",
  legalName: "Naxis Digital Studio MMC",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://naxis.az").replace(/\/$/, ""),
  foundingYear: 2018,
  email: "hello@naxis.az",
  careersEmail: "careers@naxis.az",
  phone: "+994 12 555 01 01",
  phoneHref: "tel:+994125550101",
  whatsapp: "https://wa.me/994505550101",
  telegram: "https://t.me/naxisstudio",
  address: {
    street: "Nizami küçəsi 90A",
    city: "Bakı",
    postalCode: "AZ1010",
    country: "AZ",
    lat: 40.3777,
    lng: 49.8516,
    mapUrl: "https://www.openstreetmap.org/?mlat=40.3777&mlon=49.8516#map=16/40.3777/49.8516",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/naxis",
    instagram: "https://www.instagram.com/naxis.studio",
    behance: "https://www.behance.net/naxis",
    github: "https://github.com/naxis",
  },
  rating: { value: 4.9, count: 86 },
} as const;

export type SiteConfig = typeof siteConfig;
