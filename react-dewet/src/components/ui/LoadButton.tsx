import { ChevronDown, ChevronUp } from "lucide-react";
import "./LoadButton.css";

type LoadButtonProps = {
  label: string;
  /** Arrow direction: "down" to load more, "up" to collapse. */
  direction?: "up" | "down";
  className?: string;
  onClick?: () => void;
};

/** Outlined pill button flanked by thin rules — used for "Show More / Show Less". */
export default function LoadButton({ label, direction = "down", className = "", onClick }: LoadButtonProps) {
  const Icon = direction === "up" ? ChevronUp : ChevronDown;

  return (
    <div className={`load-button ${className}`.trim()}>
      <span className="load-button-line" aria-hidden="true" />
      <button type="button" className="load-button-pill" onClick={onClick}>
        {label} <Icon size={16} />
      </button>
      <span className="load-button-line" aria-hidden="true" />
    </div>
  );
}
