import { useEffect, useRef, useState } from "react";
import Vimeo from "@u-wave/react-vimeo";
import "./HoverPreviewVideo.css";

type HoverPreviewVideoProps = {
  videoId: string;
  /** Plays while true; unmounted (and so stopped) when false. */
  playing: boolean;
  /** Restarts the clip after N seconds, so only a short teaser plays. */
  maxSeconds?: number;
};

/** Hover must last this long before the player loads, so mouse sweeps across the grid stay cheap. */
const HOVER_DELAY_MS = 250;
/** Time between the player reporting ready and the first frames showing (autoplay start-up). */
const FADE_IN_DELAY_MS = 400;

type PlayerHandle = { setCurrentTime: (seconds: number) => Promise<number> };

/**
 * Muted, controls-free teaser of a Vimeo video that fills its (position: relative) parent.
 *
 * Uses Vimeo's embedded player in background mode. The player is only mounted while
 * hovered, so a grid of these never loads more than one at a time. The parent's thumbnail
 * stays visible (with a small spinner in the corner) until the player is ready, then the
 * video fades in over it.
 *
 * Timing is driven by timers rather than the player's play/timeupdate events, which the
 * background-mode embed doesn't send reliably.
 */
export default function HoverPreviewVideo({ videoId, playing, maxSeconds = 6 }: HoverPreviewVideoProps) {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const playerRef = useRef<PlayerHandle | null>(null);

  // Mount the player after a short hover; tear everything down on un-hover.
  useEffect(() => {
    if (!playing) {
      setMounted(false);
      setReady(false);
      setVisible(false);
      playerRef.current = null;
      return;
    }
    const timer = setTimeout(() => setMounted(true), HOVER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [playing]);

  // Once the player is ready: fade it in, and keep rewinding it to loop the teaser.
  useEffect(() => {
    if (!ready) return;
    const fadeTimer = setTimeout(() => setVisible(true), FADE_IN_DELAY_MS);
    const loopTimer = setInterval(() => playerRef.current?.setCurrentTime(0), maxSeconds * 1000);
    return () => {
      clearTimeout(fadeTimer);
      clearInterval(loopTimer);
    };
  }, [ready, maxSeconds]);

  if (!mounted) return null;

  return (
    <>
      <div className={`hover-preview-video${visible ? " visible" : ""}`} aria-hidden="true">
        <Vimeo
          video={videoId}
          background
          autoplay
          muted
          loop
          responsive={false}
          onReady={(player) => {
            playerRef.current = player;
            setReady(true);
          }}
        />
      </div>
      {!visible && <span className="hover-preview-spinner" role="status" aria-label="Loading preview" />}
    </>
  );
}
