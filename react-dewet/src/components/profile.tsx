import { motion } from "framer-motion";
import '../styles/profile.css';
import { useEffect, useRef, useState } from "react";

export default function Profile() {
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
  
 const text = {
    initial: { opacity: 0, x: -50 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  return (
    <div  className="container">
     <div className="line-heading">
        <span className="title">A selection of my personal favorites</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
    <section className="hero-final">
      <div className="stack-container">
        {/* optional animated text */}
        <motion.div className="hero-text" variants={text} initial="initial" animate="animate">
          <h1>
            DE WET
            <br />
            UYS
          </h1>
          <p>
            Cinematographer <span className="bar">|</span> Camera Operator
          </p>

          <div className="hero-description">
            Passionate about capturing emotion through the lens. Specialized in cinematic
            visuals, storytelling, and immersive camera work.
          </div>
        </motion.div>

        {/* ⬇️ 3 static, staggered cards */}
        <div className="card card-back" />
        <div className="card card-mid" />
        <div className="card card-front">
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80"
            alt="portrait"
          />
        </div>
      </div>
    </section>
    
 </div> );
}
