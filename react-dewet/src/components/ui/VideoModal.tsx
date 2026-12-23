import { useEffect } from "react";
import { motion } from "framer-motion";
import Vimeo from "@u-wave/react-vimeo";
import "./VideoModal.css";

type VideoModalProps = {
  videoId: string;
  onClose: () => void;
};

/**
 * Full-screen overlay that plays a Vimeo video. Closes on backdrop click, the ✕ button, or Escape.
 * Wrap in <AnimatePresence> for the exit animation.
 */
export default function VideoModal({ videoId, onClose }: VideoModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="video-modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="video-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
      >
        <button className="video-modal-close" onClick={onClose} aria-label="Close video">
          ✕
        </button>
        <Vimeo video={videoId} responsive />
      </motion.div>
    </motion.div>
  );
}
