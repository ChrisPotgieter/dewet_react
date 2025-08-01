import { useState } from "react";
import HamburgerIcon from "../common/HamburgerIcon";
import "../styles/header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="header-container">
      <img className="corner-logo" src="./logo.svg" alt="logo" />
      <h1 className="corner-title1">UYS</h1>
      <h1 className="corner-title2">FILMS</h1>

      {/* Hamburger icon */}
      <div className="icon-mobile">
      <HamburgerIcon isOpen={menuOpen} toggle={toggleMenu} />
</div>
      {/* Desktop nav */}
      <header className="header-nav">
        <nav>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Mobile popup menu */}
      {menuOpen && (
        <div className="mobile-popup">
          <ul className="mobile-menu">
              <img className="corner-logo" src="./logo.svg" alt="logo" />
      <h1 className="corner-title1">UYS</h1>
      <h1 className="corner-title2">FILMS</h1>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Portfolio</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}
