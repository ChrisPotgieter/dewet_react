import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import "../styles/stickyHeader.css";

export default function StickyHeader() {
  const [hidden, setHidden] = useState(true);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) =>  console.log(latest));

  /* Animation variants */
  const variants = {
    visible: { y: 0,    opacity: 1, transition: { duration: 0.25 } },
    hidden:  { y: -80,  opacity: 0, transition: { duration: 0.25 } },
  };
  

  return (
    <motion.header
      className="header-wrapper"
      initial="hidden"
      animate={hidden ? "hidden" : "visible"}
      variants={variants}
    >
      <nav className="nav-bar">
        {/* Home icon */}
        <a href="#" className="nav-link home-link" aria-label="Home">
          <svg className="home-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" />
          </svg>
        </a>

        {/* Main items */}
        <a href="#" className="nav-link">Products</a>
        <a href="#" className="nav-link small-only">…</a>
        <a href="#" className="nav-link large-only">Services</a>
        <a href="#" className="nav-link large-only">About</a>
        <a href="#" className="nav-link large-only">Contact</a>
      </nav>
    </motion.header>
  );
}
