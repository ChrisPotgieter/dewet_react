import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import React, { useEffect, useRef, useState } from 'react';
import '../styles/personalF.css'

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

export default function PersonalFavorites() {
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Animate only once
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (lineRef.current) {
      observer.observe(lineRef.current);
    }

    return () => {
      if (lineRef.current) observer.unobserve(lineRef.current);
    };
  }, []);


  return (
    <div className="pContainer">
      <div className="line-heading">
      <span className="title">A selection of my personal favorites</span>
      <div ref={lineRef}
        className={`horizontal-line ${isVisible ? 'animate' : ''}`}></div>
    </div>

    
    </div>


    

  );
}
