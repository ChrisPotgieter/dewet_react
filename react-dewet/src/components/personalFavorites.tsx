import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/personalF.css';

const slidesData2 = [
  { title: "Rome, Italy", image: "./images/image11.jpg" },
  { title: "London, England", image: "./images/image10.jpg" },
  { title: "Paris, France", image: "./images/image12.jpg" },
  { title: "Berlin, Germany", image: "./images/image13.jpg" },
  { title: "Tokyo, Japan", image: "./images/image14.jpg" },
];

function ProjectDetails({ title, onBack }) {
  return (
    <motion.div
      className="details-component"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <h2>{title}</h2>
      <p>This is the placeholder for expanded project content.</p>
      <button className="reset-button" onClick={onBack}>← Back</button>
    </motion.div>
  );
}

export default function PersonalFavorites() {
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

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

  const handleCardClick = (idx) => {
    setSelectedId(idx);
  };

  const resetView = () => {
    setSelectedId(null);
  };

  return (
    <div className="pContainer">
      <div className="line-heading">
        <span className="light-span">A selection of my personal favorites</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>

      <div className="card-row">
        {slidesData2.map((card, idx) => (
          <AnimatePresence key={idx}>
            {selectedId === null && (
              <motion.div
                className="image-card"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{ duration: 0.6 }}
                style={{ backgroundImage: `url(${card.image})` }}
                onClick={() => handleCardClick(idx)}
              >
                <motion.div
                  className="overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                > 
                  <span className="card-text">{card.title}</span>
                 <div className="hover-play">

            <div className="play-button">
              ▶
          </div>
           <span className="hover-text">{card.title}</span>
        </div>
                </motion.div>
              </motion.div>
            )}

            {selectedId === idx && (
              <motion.div
                layout
                className="image-card expanded"
                style={{ backgroundImage: `url(${card.image})` }}
                transition={{ duration: 0.8 }}
              >
                <ProjectDetails title={card.title} onBack={resetView} />
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}
