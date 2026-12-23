import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import type { Testimonial } from "../../types/content";

type TestimonialsProps = {
  items: Testimonial[];
};

const MOBILE_QUERY = "(max-width: 768px)";
const AUTOPLAY_MS = 6000;

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Cards in a grid on desktop; a swipeable scroll-snap slider with dots (and gentle autoplay) on mobile. */
export default function Testimonials({ items }: TestimonialsProps) {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, []);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const distance = Math.abs(el.offsetLeft - track.offsetLeft + el.clientWidth / 2 - center);
      if (distance < best) {
        best = distance;
        closest = i;
      }
    });
    setActive(closest);
  };

  // Mobile autoplay: advance every few seconds, pausing while the user is touching the slider.
  useEffect(() => {
    if (!isMobile || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      goTo((active + 1) % items.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isMobile, items.length, active, goTo]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <div className="testimonials">
      <div className="testimonials-header">
        <div className="testimonials-eyebrow">
          <span className="testimonials-eyebrow-line" />
          <span className="testimonials-eyebrow-text">Testimonials</span>
          <span className="testimonials-eyebrow-line" />
        </div>
        <h2 className="testimonials-title">
          What Our Clients <span className="testimonials-title-red">Are Saying</span>
        </h2>
      </div>

      <div
        ref={trackRef}
        className="testimonials-wrapper"
        onScroll={handleScroll}
        onTouchStart={pause}
        onTouchEnd={resume}
        onTouchCancel={resume}
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {items.map((item, i) => (
          <motion.article
            className="testimonial-card"
            key={`${item.author}-${i}`}
            initial={isMobile ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
            <p className="testimonial-text">&ldquo;{item.text}&rdquo;</p>
            <div className="testimonial-author">
              <strong>{item.author}</strong>
              <span>{item.role}</span>
            </div>
          </motion.article>
        ))}
      </div>

      {items.length > 1 && (
        <div className="testimonials-dots" role="tablist" aria-label="Choose testimonial">
          {items.map((item, i) => (
            <button
              key={`${item.author}-dot-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial from ${item.author}`}
              className={`testimonials-dot${i === active ? " active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
