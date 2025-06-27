import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/gallery.css'
import { useEffect, useRef, useState } from 'react';
/*
const slidesData1 = [
  {
    title: "Rome, Italy",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image11.jpg",
    alt: "Rome"
  },
  {
    title: "London, England",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image10.jpg",
    alt: "London"
  },
  {
    title: "Paris, France",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image12.jpg",
    alt: "Paris"
  }
];*/


const slidesData2 = [
  {
    title: "Rome, Italy",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image11.jpg",
    alt: "Rome"
  },
  {
    title: "London, England",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image10.jpg",
    alt: "London"
  },
  {
    title: "Paris, France",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image12.jpg",
    alt: "Paris"
  }
];

export default function Gallery() {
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
    <div className="pcontainer">
       <div className="line-heading">
        <span className="title">Beyond the Screen</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
    </div>
  );
}
