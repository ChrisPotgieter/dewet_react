import { useEffect, useState } from "react";
import Slider, { type Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { localClientLogo, resolveClientLogo } from "../../data/clientLogos";
import type { Client } from "../../types/content";

// autoplaySpeed 0 + linear easing = continuous ticker scroll.
const SLIDER_SETTINGS: Settings = {
  infinite: true,
  speed: 3500,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear",
  slidesToScroll: 1,
  arrows: false,
};

function slidesToShowForWidth(width: number): number {
  if (width <= 480) return 3;
  if (width <= 768) return 3;
  if (width <= 1024) return 4;
  return 6;
}

/** react-slick's responsive breakpoints miss the first mobile paint, so drive slidesToShow ourselves. */
function useSlidesToShow(): number {
  const [count, setCount] = useState(() =>
    typeof window === "undefined" ? 6 : slidesToShowForWidth(window.innerWidth),
  );

  useEffect(() => {
    const update = () => setCount(slidesToShowForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

type ClientLogoSliderProps = {
  clients: Client[];
};

function ClientBadge({ client }: { client: Client }) {
  const localLogo = localClientLogo(client.title);
  const [src, setSrc] = useState(() => resolveClientLogo(client.title, client.image));
  const [imgFailed, setImgFailed] = useState(!src);

  useEffect(() => {
    const next = resolveClientLogo(client.title, client.image);
    setSrc(next);
    setImgFailed(!next);
  }, [client.title, client.image]);

  const showImage = Boolean(src) && !imgFailed;

  return (
    <a
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`client-card${showImage ? "" : " client-card-fallback"}`}
      style={{ backgroundColor: showImage ? client.bgColor || "#ffffff" : undefined }}
      aria-label={client.title}
    >
      {showImage ? (
        <img
          src={src}
          alt={client.title}
          referrerPolicy="no-referrer"
          onError={() => {
            if (localLogo && src !== localLogo) {
              setSrc(localLogo);
              return;
            }
            setImgFailed(true);
          }}
        />
      ) : (
        <span className="client-fallback-name">{client.title}</span>
      )}
    </a>
  );
}

/** Infinite ticker of round client logos, each linking to the client's site. */
export default function ClientLogoSlider({ clients }: ClientLogoSliderProps) {
  const slidesToShow = useSlidesToShow();

  return (
    <div className="client-slider-container">
      <div className="client-slider-label">Trusted By</div>
      <Slider key={slidesToShow} {...SLIDER_SETTINGS} slidesToShow={slidesToShow}>
        {clients.map((client, i) => (
          <div key={`${client.title}-${i}`} className="client-slide" title={client.title}>
            <ClientBadge client={client} />
          </div>
        ))}
      </Slider>
    </div>
  );
}
