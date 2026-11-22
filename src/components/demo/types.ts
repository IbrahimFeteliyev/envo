import type { Locale } from "@/i18n/config";

/**
 * Props every demo receives from `app/[locale]/(demo)/demos/[slug]/page.tsx`.
 * The page renders the Envo demo bar above the demo and the Envo outro below it.
 */
export interface DemoProps {
  locale: Locale;
  /** Envo project brief with the demo request pre-selected ("Biznesim üçün demo istəyirəm"). */
  requestHref: string;
  labels: {
    /** "Demo" badge text. */
    badge: string;
    /** "Biznesim üçün demo istəyirəm" — label for `requestHref`. */
    request: string;
    /** Envo disclaimer: generic names, nothing is sent. Show it in the demo footer. */
    disclaimer: string;
  };
}
