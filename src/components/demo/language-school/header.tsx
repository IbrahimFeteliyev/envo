"use client";

import { clsx } from "clsx";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemo } from "./demo-context";
import { s } from "./styles";
import { Wordmark } from "./wordmark";

/** Sticky header under the Envo demo bar (top: 56px), with anchor nav and a mobile menu. */
export function Header() {
  const { copy, labels } = useDemo();
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 40); // adds a shadow once scrolled
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const wide = window.matchMedia("(min-width: 1101px)");
    const onWide = () => wide.matches && setMenu(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menu]);

  return (
    <header className={clsx(s.header, compact && s.headerCompact)}>
      <div className={`${s.container} ${s.headerInner}`}>
        <a href="#ls-top" aria-label={copy.brand.home} className={s.logo}>
          <Wordmark name={copy.brand.name} badge={labels.badge} />
        </a>
        <nav aria-label={copy.nav.label} className={s.desktopNav}>
          {copy.nav.items.map((item) => (
            <a key={item.href} href={item.href} className={s.navLink}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className={s.headerActions}>
          <a href="#contact" className={`${s.button} ${s.coral} ${s.headerCta}`}>
            {copy.nav.cta} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`${s.iconButton} ${s.menuToggle}`}
            aria-label={menu ? copy.nav.close : copy.nav.open}
            aria-expanded={menu}
            aria-controls="ls-mobile-nav"
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menu && (
        <nav id="ls-mobile-nav" aria-label={copy.nav.mobileLabel} className={s.mobileNav} data-lenis-prevent>
          {copy.nav.items.map((item) => (
            <a key={item.href} href={item.href} className={s.mobileNavLink} onClick={() => setMenu(false)}>
              {item.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
          <a href="#contact" className={`${s.button} ${s.coral} ${s.mobileNavCta}`} onClick={() => setMenu(false)}>
            {copy.nav.mobileCta}
          </a>
        </nav>
      )}
    </header>
  );
}
