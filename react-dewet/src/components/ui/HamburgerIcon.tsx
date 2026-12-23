import "./HamburgerIcon.css";

type HamburgerIconProps = {
  isOpen?: boolean;
  onToggle?: () => void;
};

/** Round glass menu button: two bars that cross into an ✕ when `isOpen`. */
export default function HamburgerIcon({ isOpen = false, onToggle }: HamburgerIconProps) {
  return (
    <button
      type="button"
      className={`hamburger${isOpen ? " is-open" : ""}`}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu-panel"
      onClick={onToggle}
    >
      <span className="hamburger-bar hamburger-bar-top" />
      <span className="hamburger-bar hamburger-bar-bottom" />
    </button>
  );
}
