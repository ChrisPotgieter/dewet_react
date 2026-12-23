import { useEffect, useState } from "react";

type UseInViewOptions = {
  /** Fraction of the element that must be visible (0–1). */
  threshold?: number;
  /** Stop observing after the element first becomes visible. */
  once?: boolean;
  /** Value to report before the observer's first callback fires. */
  initialInView?: boolean;
};

/**
 * Tracks whether an element is in the viewport.
 *
 * Returns a callback ref to attach to the element and the current visibility.
 *
 * @example
 * const [ref, inView] = useInView<HTMLDivElement>();
 * return <div ref={ref} className={inView ? "animate" : ""} />;
 */
export function useInView<T extends Element>({
  threshold = 0.5,
  once = true,
  initialInView = false,
}: UseInViewOptions = {}) {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold, once]);

  return [setNode, inView] as const;
}
