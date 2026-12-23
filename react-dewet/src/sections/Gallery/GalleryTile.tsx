import { useState } from "react";
import { motion } from "framer-motion";
import HoverPreviewVideo from "../../components/ui/HoverPreviewVideo";
import type { GalleryVideo } from "../../types/content";

type GalleryTileProps = {
  video: GalleryVideo;
  thumbnail?: string;
  onSelect: () => void;
};

/** Thumbnail tile that plays a short muted preview while hovered; click opens the full video. */
export default function GalleryTile({ video, thumbnail, onSelect }: GalleryTileProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.figure
      className="exp-cell"
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ backgroundImage: thumbnail ? `url(${thumbnail})` : undefined }}
    >
      <HoverPreviewVideo videoId={video.videoId} playing={hovered} />
      <div className="exp-cell-scrim" aria-hidden="true" />
      <figcaption>{video.title}</figcaption>
      <div className="hover-play" aria-hidden="true">
        <div className="play-button">
          <svg viewBox="0 0 24 24" fill="currentColor" className="tile-play-icon">
            <path d="M9.5 7.2v9.6a.5.5 0 0 0 .76.43l7.7-4.8a.5.5 0 0 0 0-.86l-7.7-4.8a.5.5 0 0 0-.76.43Z" />
          </svg>
        </div>
      </div>
    </motion.figure>
  );
}
