import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LogoMark } from "@/components/brand/logo";
import { siteConfig } from "@/config/site";
import { localeMeta, locales } from "@/i18n/config";
import { href } from "@/i18n/routing";
import "./globals.css";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: `404 — ${siteConfig.name}`,
  description: "Səhifə tapılmadı · Page not found · Страница не найдена",
  robots: { index: false, follow: true },
};

const copy = {
  az: { title: "Səhifə tapılmadı", cta: "Ana səhifə" },
  en: { title: "Page not found", cta: "Home" },
  ru: { title: "Страница не найдена", cta: "Главная" },
} as const;

/** Rendered for URLs that match no route at all (bypasses the [locale] layout). */
export default function GlobalNotFound() {
  return (
    <html lang="az" className={geist.variable}>
      <body className="grid min-h-dvh place-items-center bg-paper px-6 text-ink antialiased">
        <main className="max-w-xl text-center">
          <LogoMark className="mx-auto size-12 text-ink" />
          <p className="mt-10 text-[8rem] font-semibold leading-none tracking-[-0.08em]">404</p>
          <ul className="mt-8 space-y-3">
            {locales.map((l) => (
              <li key={l} lang={localeMeta[l].htmlLang} className="flex items-center justify-center gap-3 text-lg">
                <span className="text-muted">{copy[l].title}</span>
                <a href={href(l, "home")} className="font-medium underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                  {copy[l].cta} →
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
