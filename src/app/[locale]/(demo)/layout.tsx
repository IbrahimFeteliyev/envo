import type { ReactNode } from "react";
/**
 * Demo websites render full-screen as their own sample site. The Envo demo bar
 * (inside each page) keeps them clearly labelled and links back to Envo.
 */
export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className="relative">
      {children}
    </main>
  );
}
