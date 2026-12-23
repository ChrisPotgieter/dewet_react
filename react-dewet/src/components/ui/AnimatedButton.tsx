import type { ButtonHTMLAttributes } from "react";
import "./AnimatedButton.css";

const ARROW_PATH =
  "M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z";

const ROTATION = {
  right: undefined,
  down: "rotate(90deg)",
  up: "rotate(-90deg)",
} as const;

export type ArrowDirection = keyof typeof ROTATION;

type AnimatedButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  arrowDirection?: ArrowDirection;
};

function Arrow({ className, direction }: { className: string; direction: ArrowDirection }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={{ transform: ROTATION[direction] }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={ARROW_PATH} />
    </svg>
  );
}

/** Gold outlined button; on hover the arrow slides across and the background fills. */
export default function AnimatedButton({
  label,
  arrowDirection = "right",
  className = "",
  type = "button",
  ...buttonProps
}: AnimatedButtonProps) {
  return (
    <button type={type} className={`animated-button ${className}`.trim()} {...buttonProps}>
      <Arrow className="arr-2" direction={arrowDirection} />
      <span className="text">{label}</span>
      <span className="circle" />
      <Arrow className="arr-1" direction={arrowDirection} />
    </button>
  );
}
