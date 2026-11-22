import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";

/** Envo site chrome: floating header, main landmark and footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative">
        {children}
      </main>
      <Footer />
    </>
  );
}
