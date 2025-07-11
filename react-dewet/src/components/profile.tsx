import { motion } from "framer-motion";
import '../styles/profile.css';

import { useEffect, useRef, useState } from "react";
import CinematographerProfile from "./cinematographerProfile";

const textVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};
export default function Profile() {
  const lineRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

  
    useEffect(() => {
  const element = lineRef.current;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setIsVisible(true);
      observer.unobserve(entry.target); // stop observing after it's visible
    }
  }, { threshold: 0.5 });

  if (element) observer.observe(element);

  return () => {
    if (element) observer.unobserve(element); // use captured reference
  };
}, []);



  return (
    <div  className="pContainer">
     <div className="line-heading">
        <span className="light-span">Whose eye is behind the lens ? </span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>


       <div className="contact-section">
<section className="hero-final2 full-col">
<CinematographerProfile/>
</section>

 <section className="hero-final full-col">
      <div className="stack-container">
        {/* optional animated text */}
        <motion.div  className="hero-text"
        variants={textVariants}
        initial="initial"
        animate="animate">
          <h1>
            DE WET
            <br />
            UYS
          </h1>
          <p>
            Cinematographer <span className="bar">|</span> Camera Operator
          </p>

        </motion.div>

        <div className="card card-back" />
        <div className="card card-mid" />
        <div className="card card-front">
          <img
            src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGhvdG9ncmFwaGVyfGVufDB8fDB8fHww"
            alt="portrait"
          />
        </div>
      </div>
    </section>
       </div>
   
    
 </div> );
}
