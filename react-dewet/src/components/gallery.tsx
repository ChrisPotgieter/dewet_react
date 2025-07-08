import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/gallery.css'
import { useEffect, useRef, useState } from 'react';
import { motion } from "framer-motion";
import LoadButton from '../common/loadButton';

const ALL_IMAGES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  label: `Pic ${i + 1}`,
  src: `https://picsum.photos/id/${i + 100}/600/400`,
}));

const INITIAL = 6;   // 3 columns × 2 rows
const STEP     = 3;  // how many to add per click (one new full row)


export default function Gallery() {
      const lineRef = useRef(null);
      const [isVisible, setIsVisible] = useState(false);
  const [visible, setVisible] = useState(INITIAL);

  const add   = () => setVisible((v) => Math.min(v + STEP, ALL_IMAGES.length));
  const reset = () => setVisible(INITIAL);

  const atMax = visible >= 9;

        useEffect(() => {
          const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entry.target);
            }
          }, { threshold: 0.5 });
      
          if (lineRef.current) observer.observe(lineRef.current);
          return () => lineRef.current && observer.unobserve(lineRef.current);
        }, []);
        
  return (
    <div className="pContainer">
       <div className="line-heading">
        <span className="light-span">Beyond the screen</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
       <section className="exp-grid-wrap">
     <div className="exp-grid">
    {ALL_IMAGES.slice(0, visible).map((img) => (
      <figure key={img.id} className="exp-cell">
  <img src={img.src} alt={img.label} />
  <figcaption>{img.label}</figcaption>

  {/* overlay */}
  <div className="hover-play">
    <div className="play-button" />
  </div>
</figure>
    ))}
  </div>
<br></br>
  <div className="exp-controls">
    <LoadButton
      label={visible >= 9 ? "Show Less" : "Show More"}
      href="#next"
      onClick={visible >= 9 ? reset : add}
    />
  </div>
</section>
    </div>
  );
}
