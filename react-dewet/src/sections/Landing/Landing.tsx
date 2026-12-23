import type { ComponentPropsWithRef } from "react";
import Header from "../../components/layout/Header";
import VerticalSlider from "./VerticalSlider";
import ScrollDownButton from "./ScrollDownButton";
import { useLandingSlides } from "../../hooks/useSiteContent";
import "./Landing.css";

type LandingProps = ComponentPropsWithRef<"section">;

/** Hero section: translucent header over two diagonally split sliders scrolling in opposite directions. */
export default function Landing(props: LandingProps) {
  const slides = useLandingSlides();

  return (
    <section {...props} className="landing">
      <Header />
      <div className="landing-container">
        {slides && (
          <>
            <VerticalSlider className="image-slider1" slides={slides.left} />
            <VerticalSlider className="image-slider2" slides={slides.right} reverse />
          </>
        )}
        <div className="hero-divider" aria-hidden="true">
          <div className="hero-divider-glow-wrap">
            <div className="hero-divider-glow" />
          </div>
          <div className="hero-divider-line" />
          <div className="hero-divider-flare" />
        </div>
      </div>
      <ScrollDownButton />
    </section>
  );
}
