import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/gallery.css'
import { useEffect, useRef, useState } from 'react';
import { motion } from "framer-motion";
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

const DATA = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  title: i % 2 === 0 ? "Test" : "Lorem Ip", // Only some have titles
  src: `https://picsum.photos/id/${i + 30}/800/500`,
}));

export default function Gallery() {
      const lineRef = useRef(null);
      const [isVisible, setIsVisible] = useState(false);
       const BATCH = 6;
  const [count, setCount] = useState(BATCH);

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
        <span className="light-span">Beyond the Screen</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
      <>
      <motion.section className="grid-wrapper" layout>
        {DATA.slice(0, count).map((item) => (
          <motion.div
            key={item.id}
            className="card"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <img src={item.src} alt="" />
             <div className="hover-play">
            <div className="play-button">
              ▶
          </div>
           <span className="hover-text">{item.title}</span>
          </div>


          
          </motion.div>
        ))}
      </motion.section>

      {count < DATA.length && (
        <div className="loadmore-wrapper">
          <div className="divider" />
          <button
            className="loadmore"
            onClick={() => setCount((c) => c + BATCH)}
          >
            Load More
          </button>
          <div className="divider" />
        </div>
      )}
    </>
    </div>
  );
}
