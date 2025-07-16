

export default function HamburgerIcon({ isOpen = false, toggle = () => {} }) {
  return (
    <button
      aria-label="Toggle menu"
      onClick={toggle}
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: 0,
        position: "fixed",
        top: 15,
        right: 20,
        zIndex: 1100,
        width: 40,
        height: 40,
      }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 80"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="80"
          height="10"
          rx="8"
          fill="white"
          style={{
            transformOrigin: "40px 15px",
            transition: "transform 0.3s ease",
            transform: isOpen ? "rotate(45deg) translate(12px, 12px)" : "none",
          }}
        />
        <rect
          y="30"
          width="80"
          height="10"
          rx="8"
          fill="white"
          style={{
            transition: "opacity 0.3s ease",
            opacity: isOpen ? 0 : 1,
          }}
        />
        <rect
          y="60"
          width="80"
          height="10"
          rx="8"
          fill="white"
          style={{
            transformOrigin: "40px 65px",
            transition: "transform 0.3s ease",
            transform: isOpen ? "rotate(-45deg) translate(13px, -13px)" : "none",
          }}
        />
      </svg>
    </button>
  );
}
