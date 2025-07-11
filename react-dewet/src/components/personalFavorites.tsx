import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/personalF.css';

const slidesData2 = [
  { title: "Rome, Italy", image: "https://images.pexels.com/photos/1581855/pexels-photo-1581855.jpeg" },
  { title: "London, England", image: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg" },
  { title: "Paris, France", image: "https://images.pexels.com/photos/2397414/pexels-photo-2397414.jpeg" },
  { title: "Outer, Space", image: "https://images.pexels.com/photos/7662610/pexels-photo-7662610.jpeg" },
  { title: "Tokyo, Japan", image: "https://images.pexels.com/photos/32889407/pexels-photo-32889407.jpeg" },
];

type ProjectDetailsProps = {
  title: string;          // or whatever makes sense (e.g. ReactNode)
  onBack: () => void;     // no‑arg callback that returns nothing
};

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ title, onBack }) => (
  <motion.div
    className="details-component"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.6 }}
  >
    <h2>{title}</h2>
    <p>This is where the video will go</p>

    {/* “← Back” button calls the typed callback */}
    <button className="reset-button" onClick={onBack}>
      ←Back
    </button>
  </motion.div>
);

export default function PersonalFavorites() {
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
const [selectedId, setSelectedId] = useState<number | null>(null);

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

const handleCardClick = (idx: number): void => {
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
                <ProjectDetails title=''  onBack={resetView} />
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}
