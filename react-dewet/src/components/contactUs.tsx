import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/contactUs.css'
import { useEffect, useRef, useState } from 'react';
import PhotoCard from '../common/photoCard';
import ContactForm from '../common/ContactForm';

export default function ContactUs() {
 const lineRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

  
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
    <div className="container">
   
  
      <div className="line-heading">
        <span className="light-span">A selection of my personal favorites</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>

      </div>

      <div className="contact-section">
        <PhotoCard />
        <ContactForm />
      </div>
    </div>
  );
}