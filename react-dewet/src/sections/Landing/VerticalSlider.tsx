import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import SlideTitle from "../../components/ui/SlideTitle";
import { isVideoUrl } from "../../lib/media";
import type { Slide } from "../../types/content";

type VerticalSliderProps = {
  slides: Slide[];
  className: string;
  /** Scroll upwards instead of downwards. */
  reverse?: boolean;
  /** Milliseconds between slides. */
  delay?: number;
};

/** Auto-playing, looping vertical slider of images or muted video clips, with a centred title on each slide. */
export default function VerticalSlider({ slides, className, reverse = false, delay = 5000 }: VerticalSliderProps) {
  return (
    <Swiper
      // Swiper's loop clones slides on init, so remount when the slide list changes.
      key={slides.map((s) => `${s.image}|${s.title}|${s.accent ?? ""}`).join("||")}
      className={className}
      direction="vertical"
      modules={[Autoplay]}
      loop={slides.length > 1}
      autoplay={{ delay, reverseDirection: reverse, disableOnInteraction: false }}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="img-slide">
            {isVideoUrl(slide.image) ? (
              <video src={slide.image} aria-label={slide.alt} autoPlay muted loop playsInline />
            ) : (
              <img src={slide.image} alt={slide.alt} />
            )}
            <div className="overlay" />
            <div className="img-slide-title">
              <SlideTitle title={slide.title} accent={slide.accent} />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
