import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import GalleryTile from "./GalleryTile";
import LoadButton from "../../components/ui/LoadButton";
import VideoModal from "../../components/ui/VideoModal";
import { useVimeoThumbnails } from "../../hooks/useVimeoThumbnails";
import { useGalleryVideos } from "../../hooks/useSiteContent";
import "./Gallery.css";

/** Number of videos shown before "Show More" is clicked. */
const INITIAL_COUNT = 6;

/** "Past Work" — grid of Vimeo thumbnails; hovering plays a preview, clicking opens it in a modal. */
export default function Gallery() {
  const videos = useGalleryVideos() ?? [];
  const [expanded, setExpanded] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const thumbnails = useVimeoThumbnails(videos.map((v) => v.videoId));

  const visibleVideos = expanded ? videos : videos.slice(0, INITIAL_COUNT);

  return (
    <section id="past-work" className="gallery-section">
      <div className="gallery-inner">
        <div className="gallery-header">
          <div className="gallery-eyebrow">
            <span className="gallery-eyebrow-line" />
            <span className="gallery-eyebrow-text">Past Work</span>
            <span className="gallery-eyebrow-line" />
          </div>
          <h2 className="gallery-title">
            Explore <span className="gallery-title-red">My Projects</span>
          </h2>
        </div>

        <div className="exp-grid">
          {visibleVideos.map((video) => (
            <GalleryTile
              key={video.id ?? video.videoId}
              video={video}
              thumbnail={thumbnails[video.videoId]}
              onSelect={() => setSelectedVideoId(video.videoId)}
            />
          ))}
        </div>

        {videos.length > INITIAL_COUNT && (
          <div className="exp-controls">
            <LoadButton
              label={expanded ? "Show Less" : "Show More"}
              direction={expanded ? "up" : "down"}
              onClick={() => setExpanded((prev) => !prev)}
            />
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedVideoId && <VideoModal videoId={selectedVideoId} onClose={() => setSelectedVideoId(null)} />}
      </AnimatePresence>
    </section>
  );
}
