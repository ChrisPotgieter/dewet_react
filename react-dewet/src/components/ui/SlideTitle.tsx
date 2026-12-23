import { titleLines } from "../../lib/text";
import "./SlideTitle.css";

type SlideTitleProps = {
  /** White headline; line breaks are kept. */
  title: string;
  /** Optional red brush-script phrase shown beneath the headline. */
  accent?: string;
};

/**
 * Hero headline: white sans-serif text with an optional red brush-script phrase and
 * tapered brush-stroke swoosh. Size scales with the parent's `font-size`, so it is shared
 * by the landing sliders and the admin's live preview.
 */
export default function SlideTitle({ title, accent }: SlideTitleProps) {
  const lines = titleLines(title);
  const accentText = accent?.trim();

  return (
    <h1 className="slide-title">
      {lines.map((line, i) => (
        <span className="slide-title-main" key={i}>
          {line}
        </span>
      ))}
      {accentText && (
        <span className="slide-title-accent">
          {accentText}
          <svg
            className="slide-title-swoosh"
            viewBox="0 0 240 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M2 15 C 74 8, 158 2, 238 4 C 170 9, 88 15, 2 15 Z" fill="currentColor" />
          </svg>
        </span>
      )}
    </h1>
  );
}
