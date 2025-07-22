import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/personalF.css';
import Vimeo from '@u-wave/react-vimeo';

const slidesData2 = [
  { title: "Food Trail SA S2", videoId: "910403022" },
  { title: "DStv Upsize Campaign", videoId: "1090789009" },
  { title: "Mega Lekker Escape 2025", videoId: "1083848437" },
  { title: "Khaya Burwana - Woolies Youth Makers", videoId: "1078789528" },
  { title: "Envirokid", videoId: "936368296" },
];

type ProjectDetailsProps = {
  videoId: string;          // or whatever makes sense (e.g. ReactNode)
  onBack: () => void;     // no‑arg callback that returns nothing
};


export const ProjectDetails: React.FC<ProjectDetailsProps> = ({videoId, onBack }) => (
  <div className="video-only-container">
    <button className="close-button" onClick={onBack}>✕</button>
    <div className="video-wrapper">
      <Vimeo video={videoId} responsive />
    </div>
  </div>
);

export default function PersonalFavorites() {
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
const [selectedId, setSelectedId] = useState<number | null>(null);
const [thumbnails, setThumbnails] = useState<{ [key: number]: string }>({});

useEffect(() => {
  const element = lineRef.current;
 const fetchThumbnails = async () => {
    const results: { [key: number]: string } = {};

    await Promise.all(
      slidesData2.map(async (card, idx) => {
        const res = await fetch(
          `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${card.videoId}`
        );
        const data = await res.json();
        const highRes = data.thumbnail_url.replace('_295x166', '_1280');
        results[idx] = highRes;
      })
    );

    setThumbnails(results);
  };

  fetchThumbnails();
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
                style={{ backgroundImage: `url(${thumbnails[idx]}` }}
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

          {selectedId !== null && (
  <div className="modal-overlay" onClick={resetView}>
    <motion.div
      className="modal-content"
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <ProjectDetails onBack={resetView} videoId={card.videoId} />
    </motion.div>
  </div>
)}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}
