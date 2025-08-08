import { useState } from "react";
import HamburgerIcon from "../common/HamburgerIcon";
import "../styles/header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="header-container">
      {/* ----- Corner Logo and Titles ----- */}
      <div className="sticky-logo-container">
        <img className="corner-logo" src="./logo.svg" alt="logo" />
        <h1 className="corner-title1">UYS</h1>
        <h1 className="corner-title2">FILMS</h1>
      </div>

      {/* Hamburger Icon for Mobile */}
      <div className="icon-mobile">
        <HamburgerIcon isOpen={menuOpen} toggle={toggleMenu} />
      </div>

      {/* Desktop Navigation */}
      <header className="header-nav">
        <nav>
          <ul className="nav-links">
            <li><a href="#">About</a></li>
            <li><a href="#">Behind the Lens</a></li>
         
            <li><a href="#">Past Work</a></li>
            <li><a href="#">Testimonials</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-popup">
          <ul className="mobile-menu">
            <img className="corner-logo" src="./logo.svg" alt="logo" />
            <h1 className="corner-title1">UYS</h1>
            <h1 className="corner-title2">FILMS</h1>
            <li><a href="#" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Behind the Lens</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Showreel</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Past Work</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Testimonials</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}
