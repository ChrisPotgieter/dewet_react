import type { MouseEvent } from "react";
import { ChevronDown } from "lucide-react";

/** Pill-shaped chevron at the bottom of the hero; scrolls to the section after the landing. */
export default function ScrollDownButton() {
  const scrollToNext = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.closest("section")?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="scroll-down">
      <span className="scroll-down-line" />
      <button type="button" className="scroll-down-button" aria-label="Scroll down" onClick={scrollToNext}>
        <ChevronDown size={16} />
      </button>
      <span className="scroll-down-line" />
    </div>
  );
}
