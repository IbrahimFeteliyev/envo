import { Onest, Playfair_Display } from "next/font/google";
import type { DemoProps } from "../types";
import { content } from "./content";
import { DemoProvider } from "./demo-context";
import { DialogHost } from "./demo-dialog";
import { FloatingTrial } from "./floating-trial";
import { Header } from "./header";
import { s } from "./styles";
import { Abroad, Benefits, Contact, Courses, Faq, Footer, Hero, Marquee, Speaking, Topbar } from "./sections";

// Both verified to include Azerbaijani (ə Ə ı İ ğ) and Cyrillic glyphs.
const serif = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ls-serif",
  display: "swap",
});

const sans = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-ls-sans",
  display: "swap",
});

/**
 * Language school demo: a one-page site with course catalogue, level check,
 * study-abroad and speaking-club info, FAQ and a simulated trial-lesson sign-up.
 * Static sections render on the server; dialogs, carousel, slider, accordion,
 * header and form are small client components sharing one context.
 */
export default function LanguageSchoolDemo({ locale, requestHref, labels }: DemoProps) {
  const copy = content[locale];
  return (
    <div id="ls-top" className={`${serif.variable} ${sans.variable} ${s.root}`}>
      <DemoProvider copy={copy} labels={labels} requestHref={requestHref}>
        <Topbar copy={copy} badge={labels.badge} />
        <Header />
        <Hero copy={copy} />
        <Marquee copy={copy} />
        <Courses copy={copy} />
        <Benefits copy={copy} />
        <Abroad copy={copy} />
        <Speaking copy={copy} />
        <Faq copy={copy} />
        <Contact copy={copy} />
        <Footer copy={copy} labels={labels} requestHref={requestHref} />
        <FloatingTrial />
        <DialogHost />
      </DemoProvider>
    </div>
  );
}
