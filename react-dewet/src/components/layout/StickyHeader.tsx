import { motion } from "framer-motion";
import LogoMark from "../ui/LogoMark";
import { NAV_LINKS } from "../../data/navigation";
import "./StickyHeader.css";

const variants = {
  visible: { y: 0, opacity: 1, transition: { duration: 0.25 } },
  hidden: { y: -80, opacity: 0, transition: { duration: 0.25 } },
};

/** Compact fixed header that slides in once the landing hero scrolls out of view (desktop only). */
export default function StickyHeader() {
  return (
    <motion.header className="header-wrapper" initial="hidden" animate="visible" variants={variants}>
      <div className="nav-bar">
        <a href="#landing" className="logo-style1">
          <LogoMark className="home-icon1" />
          <span className="sticky-brand-name">UYS FILMS</span>
        </a>

        <nav className="sticky-nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
