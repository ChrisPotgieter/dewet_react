import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Vimeo from '@u-wave/react-vimeo';
import LoadButton from '../common/loadButton';
import '../styles/gallery.css';

const videos = [
  { title: "Mega Lekker Escape 2024", videoId: "1078783534" },
  { title: "Dr Howard and his team were amazing", videoId: "1047232717" },
  { title: "I knew I could trust someone like Howard", videoId: "1047232597" },
  { title: "Now, I can't smile enough", videoId: "1047232500" },
  { title: "Implant and Aesthetic Academy", videoId: "987064823" },
  { title: "Smoke Screen - Retail Risk Cape Town 2024", videoId: "936379240" },
  { title: "Bonus Video Example", videoId: "910403022" }, // Add more videos if needed
];

const INITIAL = 6;

type ProjectDetailsProps = {
  videoId: string;
  onBack: () => void;
};

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ videoId, onBack }) => (
  <div className="video-only-container">
    <button className="close-button" onClick={onBack}>✕</button>
    <div className="video-wrapper">
      <Vimeo video={videoId} responsive />
    </div>
  </div>
);

export default function Gallery() {
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL);
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [thumbnails, setThumbnails] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    const element = lineRef.current;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.5 });

    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  useEffect(() => {
    const fetchThumbnails = async () => {
      const results: { [key: number]: string } = {};

      await Promise.all(
        videos.map(async (card, idx) => {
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
  }, []);

  const handleVideoClick = (idx: number) => setSelectedVideo(idx);
  const closeVideo = () => setSelectedVideo(null);

  const toggleShowMore = () => {
    if (visibleCount === INITIAL) {
      setVisibleCount(videos.length);
    } else {
      setVisibleCount(INITIAL);
    }
  };

  return (
    <div className="pContainer">
      <div className="line-heading">
        <span className="light-span">Explore my projects</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>

      {/* Video Grid Section */}
      <section className="exp-grid-wrap">
        <div className="exp-grid">
          {videos.slice(0, visibleCount).map((card, idx) => (
            <AnimatePresence key={idx}>
              {selectedVideo === null && (
                <motion.figure
                  className="exp-cell"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.3 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleVideoClick(idx)}
                  style={{
                    backgroundImage: `url(${thumbnails[idx]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <figcaption>{card.title}</figcaption>
                  <div className="hover-play">
                    <div className="play-button" />
                  </div>
                </motion.figure>
              )}

              {selectedVideo === idx && (
                <div className="modal-overlay" onClick={closeVideo}>
                  <motion.div
                    className="modal-content"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectDetails videoId={card.videoId} onBack={closeVideo} />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          ))}
        </div>
<br></br>
        {/* Show More / Show Less */}
        {videos.length > INITIAL && (
          <div className="exp-controls">
            <LoadButton
              label={visibleCount === INITIAL ? "Show More" : "Show Less"}
              onClick={toggleShowMore}
            />
          </div>
        )}
      </section>
    </div>
  );
}
