import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Vimeo from "@u-wave/react-vimeo";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useVimeoThumbnails } from "../../hooks/useVimeoThumbnails";
import { useFeaturedVideos } from "../../hooks/useSiteContent";
import { splitAccent } from "../../lib/text";
import type { FeaturedVideo } from "../../types/content";
import "./PersonalFavourites.css";

/** Label shown above the title when a video doesn't set its own. */
const DEFAULT_EYEBROW = "Our Work";

/** Title plus red accent text: highlighted in place if the title contains it, otherwise added after it. */
function FeaturedTitle({ video, className = "vimeo-title" }: { video: FeaturedVideo; className?: string }) {
  const accent = video.accent?.trim();
  const { before, match, after } = splitAccent(video.title, accent);
  const appended = accent && !match ? accent : "";
  return (
    <h2 className={className}>
      {appended ? before.trim() : before}
      {match && <span className="vimeo-title-accent">{match}</span>}
      {after}
      {appended && (
        <>
          {" "}
          <span className="vimeo-title-accent">{appended}</span>
        </>
      )}
    </h2>
  );
}

/** Split modal: widescreen Vimeo player on the left, themed title/meta/description on the right. */
function VideoDetailsModal({ video, onClose }: { video: FeaturedVideo; onClose: () => void }) {
  const eyebrow = (video.eyebrow ?? DEFAULT_EYEBROW).trim();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="vimeo-modal-overlay" onClick={onClose}>
      <motion.div
        className="vimeo-modal"
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={onClose} aria-label="Close video">
          <X size={18} />
        </button>

        <div className="modal-left">
          <div className="modal-player-frame">
            <Vimeo video={video.videoId} autoplay controls responsive showByline={false} showTitle={false} />
          </div>
        </div>

        <div className="modal-right">
          {eyebrow && (
            <div className="modal-eyebrow">
              <span className="modal-eyebrow-text">{eyebrow}</span>
              <span className="modal-eyebrow-line" />
            </div>
          )}
          <FeaturedTitle video={video} className="vimeo-modal-title" />
          {video.sideTitle && <p className="video-meta">{video.sideTitle}</p>}
          {video.description && <p className="video-description">{video.description}</p>}
        </div>
      </motion.div>
    </div>
  );
}

/** Full-height hero carousel of featured videos; hovering previews, clicking opens the details modal. */
export default function PersonalFavourites() {
  const videos = useFeaturedVideos() ?? [];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<FeaturedVideo | null>(null);
  const hoverVideoRef = useRef<HTMLVideoElement | null>(null);
  const thumbnails = useVimeoThumbnails(videos.map((v) => v.videoId));

  const count = videos.length;
  // Modulo keeps the index valid if videos are removed in the admin while viewing.
  const activeIndex = count ? currentSlide % count : 0;
  const currentVideo: FeaturedVideo | undefined = videos[activeIndex];
  const nextSlide = () => setCurrentSlide((activeIndex + 1) % count);
  const prevSlide = () => setCurrentSlide((activeIndex - 1 + count) % count);
  const eyebrow = currentVideo ? (currentVideo.eyebrow ?? DEFAULT_EYEBROW).trim() : "";

  return (
    <div className="section-container">
      <div className="vimeo-hero-container">
        {currentVideo && (
          <div className="vimeo-slider">
            <div className="arrow left" role="button" aria-label="Previous video" onClick={prevSlide}>
              <ChevronLeft size={22} />
            </div>

            <div className="vimeo-card">
              <div
                className="vimeo-thumbnail"
                style={{ backgroundImage: `url(${thumbnails[currentVideo.videoId]})` }}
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
                  {eyebrow && (
                    <div className="vimeo-eyebrow">
                      <span className="vimeo-eyebrow-line" />
                      <span className="vimeo-eyebrow-text">{eyebrow}</span>
                      <span className="vimeo-eyebrow-line" />
                    </div>
                  )}
                  <FeaturedTitle video={currentVideo} />
                  <button className="vimeo-play-button">
                    <span className="play-circle">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="play-icon" aria-hidden="true">
                        <path d="M9.5 7.2v9.6a.5.5 0 0 0 .76.43l7.7-4.8a.5.5 0 0 0 0-.86l-7.7-4.8a.5.5 0 0 0-.76.43Z" />
                      </svg>
                    </span>
                    <span className="play-label">Play Video</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="arrow right" role="button" aria-label="Next video" onClick={nextSlide}>
              <ChevronRight size={22} />
            </div>
          </div>
        )}

        {/* Mobile-only pager (hidden on desktop via CSS) */}
        {count > 1 && (
          <div className="slide-bubbles">
            <div className="arrowmobile left" role="button" aria-label="Previous video" onClick={prevSlide}>
              <ChevronLeft size={20} />
            </div>
            <div className="slide-bubbles-dots">
              {videos.map((video, idx) => (
                <div
                  key={video.videoId}
                  className={`slide-bubble ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
            <div className="arrowmobile right" role="button" aria-label="Next video" onClick={nextSlide}>
              <ChevronRight size={20} />
            </div>
          </div>
        )}

        {selectedVideo && <VideoDetailsModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
      </div>
    </div>
  );
}
