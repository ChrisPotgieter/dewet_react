import  { useState, useEffect, useRef } from "react";
import Vimeo from "@u-wave/react-vimeo";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "../styles/personalFavourites.css";

// 1. Define the type for a video item
type VideoItem = {
  title: string;
  sideTitle: string;
  videoId: string;
  description: string;
};

// 2. Define the props
type VimeoHeroGalleryProps = {
  videos?: VideoItem[];
};

// 3. Default video list (fallback)
const defaultVideos: VideoItem[] = [
  {
    title: "Food Trail SA S2",
    sideTitle: "Dewet Uys • Romance • 01:07",
    videoId: "910403022",
    description: "Lorem ipsum dolor sit amet Lorem ipsum dolor sit ametLorem ipsum dolor sit amet Lorem ipsum dolor sit amet"
  },
  {
    title: "DStv Upsize Campaign",
    sideTitle: "Dewet Uys • Romance • 00:59",
    videoId: "1090789009",
    description: "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet"
  },
  {
    title: "Mega Lekker Escape 2025",
    sideTitle: "Dewet Uys • Romance • 03:55",
    videoId: "1083848437",
    description: "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet ametLorem ipsum dolor sit amet"
  },
  {
    title: "Khaya Burwana - Woolies Youth Makers",
    sideTitle: "Dewet Uys • Romance • 01:07",
    videoId: "1078789528",
    description: "Lorem ipsum dolor sit amet"
  },
  {
    title: "Envirokid",
    sideTitle: "Dewet Uys • Romance • 01:07",
    videoId: "936368296",
    description: "Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet"
  }
];

export default function VimeoHeroGallery({ videos = defaultVideos }: VimeoHeroGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [thumbnails, setThumbnails] = useState<Record<number, string>>({});
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const hoverVideoRef = useRef<HTMLVideoElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  const currentVideo = videos[currentSlide];

  // Fetch thumbnails from Vimeo
  useEffect(() => {
    const fetchThumbnails = async () => {
      const results: Record<number, string> = {};

      await Promise.all(
        videos.map(async (video, idx) => {
          const res = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${video.videoId}`);
          const data = await res.json();
          const highRes = data.thumbnail_url.replace("_295x166", "_1280");
          results[idx] = highRes;
        })
      );

      setThumbnails(results);
    };

    fetchThumbnails();
  }, [videos]);

  // Intersection observer to trigger animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (lineRef.current) observer.observe(lineRef.current);

    return () => observer.disconnect();
  }, []);

  // Slide navigation
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % videos.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <div className="pContainer">
      {/* Section heading */}
      <div className="line-heading">
        <span className="light-span">A selection of my personal favorites</span>
        <div ref={lineRef} className={`horizontal-line ${isVisible ? "animate" : ""}`} />
      </div>

      {/* Hero carousel */}
      <div className="vimeo-hero-container">
        <div className="vimeo-slider">
          <div className="arrow left" onClick={prevSlide}><ChevronLeft size={32} /></div>

          <div className="vimeo-card">
            {activeIndex === currentSlide ? (
              <div className="vimeo-player-wrapper">
                <Vimeo
                  video={currentVideo.videoId}
                  autoplay
                  controls
                  responsive
                  showByline={false}
                  showTitle={true}
                  style={{ zIndex: 2 }}
                />
                <button className="close-button" onClick={() => setActiveIndex(null)}>
                  <X className="close-icon" />
                </button>
              </div>
            ) : (
              <div
                className="vimeo-thumbnail"
                style={{ backgroundImage: `url(${thumbnails[currentSlide]})` }}
                onClick={() => setSelectedVideo(currentVideo)}
                onMouseEnter={() => hoverVideoRef.current?.play()}
                onMouseLeave={() => hoverVideoRef.current?.pause()}
              >
                <video
                  ref={hoverVideoRef}
                  src={`https://player.vimeo.com/progressive_redirect/playback/${currentVideo.videoId}/720p`}
                  muted
                  loop
                  playsInline
                  className="hover-preview smooth-transition"
                />
                <div className="vimeo-dark-overlay" />
                <div className="vimeo-overlay">
                  <h2 className="vimeo-title">{currentVideo.title}</h2>
                  <button className="vimeo-play-button">
                    <div className="play-circle">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="play-icon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 12.75L9.75 15.25V8.75l4.5 2.5z" />
                      </svg>
                    </div>
                    <span className="underline">Play Video</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="arrow right" onClick={nextSlide}><ChevronRight size={32} /></div>
        </div>

        {/* Slide indicator bubbles */}
        {videos.length > 1 && (
          <div className="slide-bubbles">
            <div className="arrowmobile left" onClick={prevSlide}><ChevronLeft size={24} /></div>
            {videos.map((_, idx) => (
              <div
                key={idx}
                className={`slide-bubble ${idx === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
            <div className="arrowmobile right" onClick={nextSlide}><ChevronRight size={24} /></div>
          </div>
        )}

        {/* Modal view for selected video */}
        {selectedVideo && (
          <div className="vimeo-modal-overlay" onClick={() => setSelectedVideo(null)}>
            <div className="vimeo-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-left">
                <Vimeo
                  video={selectedVideo.videoId}
                  autoplay
                  controls
                  responsive
                  showByline={false}
                  showTitle={false}
                />
              </div>
              <div className="modal-right">
                <h2>{selectedVideo.title}</h2>
                <p className="video-meta">{selectedVideo.sideTitle}</p>
                <p className="video-description">{selectedVideo.description}</p>
                <button className="close-button" onClick={() => setSelectedVideo(null)}>
                  <X className="close-icon" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
