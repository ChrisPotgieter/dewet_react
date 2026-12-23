import { useEffect, useState } from "react";
import HamburgerIcon from "../ui/HamburgerIcon";
import LogoMark from "../ui/LogoMark";
import { NAV_LINKS } from "../../data/navigation";
import "./Header.css";

/** Logo mark + "UYS FILMS" wordmark. */
function BrandMark() {
  return (
    <div className="brand">
      <LogoMark className="brand-logo" />
      <span className="brand-name">UYS FILMS</span>
    </div>
  );
}

const CONTACT_HREF = NAV_LINKS[NAV_LINKS.length - 1].href;

/** Translucent header laid over the hero: inline nav on desktop, hamburger + slide-in panel on mobile. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // While the panel is open: close on Escape and stop the page (the .app scroller) moving behind it.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    const scroller = document.querySelector<HTMLElement>(".app");
    const previousOverflow = scroller?.style.overflowY ?? "";
    if (scroller) scroller.style.overflowY = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (scroller) scroller.style.overflowY = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <div className="header-container">
      <BrandMark />

      <div className="icon-mobile">
        <HamburgerIcon isOpen={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
      </div>

      <header className="header-nav">
        <nav>
          <ul className="nav-links">
            {NAV_LINKS.map((link, index) => (
              <li key={link.label}>
                {/* The hero is the first section, so the first link is the "current" one. */}
                <a href={link.href} className={index === 0 ? "active" : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className={`mobile-menu-root${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-backdrop" onClick={closeMenu} />

        <aside id="mobile-menu-panel" className="mobile-panel" aria-label="Site menu">
          <BrandMark />

          <div className="mobile-eyebrow">
            <span className="mobile-eyebrow-text">Menu</span>
            <span className="mobile-eyebrow-line" />
          </div>

          <nav>
            <ul className="mobile-menu">
              {NAV_LINKS.map((link, index) => (
                <li key={link.label} style={{ ["--i" as string]: index }}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className={index === 0 ? "active" : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="mobile-menu-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="mobile-menu-label">{link.label}</span>
                    <span className="mobile-menu-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-panel-footer">
            <a href={CONTACT_HREF} className="mobile-cta" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              Let&apos;s Chat
            </a>
            <span className="mobile-panel-copy">© {new Date().getFullYear()} UYS FILMS</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
