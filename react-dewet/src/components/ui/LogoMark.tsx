import "./LogoMark.css";

type LogoMarkProps = {
  /** Sizing/positioning is controlled by the parent's class (set a `width`). */
  className?: string;
};

/**
 * The "U" logo as inline SVG so its two halves can animate independently:
 * on load the left half rises and the right half drops into place; on hover they slide past
 * each other and settle back.
 */
export default function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg
      className={`logo-mark ${className}`.trim()}
      viewBox="0 0 152 176"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="UYS Films logo"
    >
      <path className="logo-mark-left" d="M0 0H66V176H50C22.3858 176 0 153.614 0 126V0Z" />
      <path className="logo-mark-right" d="M86 0H152V176H86V0Z" />
    </svg>
  );
}
