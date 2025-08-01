import '../styles/personalFavourites.css';

import React, { useState, useEffect, useRef } from "react";
import Vimeo from "@u-wave/react-vimeo";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function VimeoHeroGallery({
  videos = [
    { title: "Food Trail SA S2",sideTitle:"Dewet Uys • Romance • 01:07", videoId: "910403022", description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam" ,},
    { title: "DStv Upsize Campaign",sideTitle:"Dewet Uys • Romance • 00:59", videoId: "1090789009", description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam" },
    { title: "Mega Lekker Escape 2025",sideTitle:"Dewet Uys • Romance • 03:55", videoId: "1083848437" , description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam"},
    { title: "Khaya Burwana - Woolies Youth Makers",sideTitle:"Dewet Uys • Romance • 01:07", videoId: "1078789528", description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam" },
    { title: "Envirokid",sideTitle:"Dewet Uys • Romance • 01:07", videoId: "936368296", description:"Lorem ipsum dolor sit amet. Ut enim ad minim veniam" }
  ]
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [thumbnails, setThumbnails] = useState({});
  const hoverVideoRef = useRef(null);
  const [selectedVideo, setSelectedVideo] = useState(null); 
  const lineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const fetchThumbnails = async () => {
      const results = {};

      await Promise.all(
        videos.map(async (video, idx) => {
          const res = await fetch(
            `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${video.videoId}`
          );
          const data = await res.json();
          const highRes = data.thumbnail_url.replace("_295x166", "_1280");
          results[idx] = highRes;
        })
      );

      setThumbnails(results);
    };

    fetchThumbnails();
  }, [videos]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % videos.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const video = videos[currentSlide];

  return (
      <div className="pContainer">
      <div className="line-heading">
        <span className="light-span">A selection of my personal favorites</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
    <div className="vimeo-hero-container">
      <div className="vimeo-slider">
        <div className="arrow left" onClick={prevSlide}>
          <ChevronLeft size={32} />
        </div>

        <div className="vimeo-card">
          {activeIndex === currentSlide ? (
            <div className="vimeo-player-wrapper">
              <Vimeo
                video={video.videoId}
                autoplay
                controls={true}  
                responsive
                showByline={false}
                showTitle={true}
              />
              <button
                className="close-button"
                onClick={() => setActiveIndex(null)}
              >
                <X className="close-icon" />
              </button>
            </div>
          ) : (
            <div
              className="vimeo-thumbnail"
              style={{ backgroundImage: `url(${thumbnails[currentSlide]})` }}
              onClick={() => setSelectedVideo(video)}
              onMouseEnter={() => {
                if (hoverVideoRef.current) {
                  hoverVideoRef.current.play();
                }
              }}
              onMouseLeave={() => {
                if (hoverVideoRef.current) {
                  hoverVideoRef.current.pause();
                }
              }}
            >
              <video
                ref={hoverVideoRef}
                src={`https://player.vimeo.com/progressive_redirect/playback/${video.videoId}/720p`}
                muted
                loop
                playsInline
                className="hover-preview smooth-transition"
              />
              <div className="vimeo-dark-overlay"></div>
              <div className="vimeo-overlay">
                <span className="vimeo-author">&nbsp;</span>
                <h2 className="vimeo-title">{video.title}</h2>
                <button className="vimeo-play-button">
                  <div className="play-circle">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                     
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="play-icon"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.25 12.75L9.75 15.25V8.75l4.5 2.5z"
                      />
                    </svg>
                  </div>
                  <span className="underline">Play Video</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="arrow right" onClick={nextSlide}>
          <ChevronRight size={32} />
        </div>
      </div>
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
        <p className="video-description">
          {selectedVideo.description}
        </p>
        <button
          className="close-button"
          onClick={() => setSelectedVideo(null)}
        >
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
