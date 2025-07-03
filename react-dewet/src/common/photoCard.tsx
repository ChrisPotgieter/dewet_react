import React from "react";
import "../styles/photoCard.css";

export default function PhotoCard({
  src = "https://images.unsplash.com/photo-1513031300226-c8fb12de9ade?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  alt = "Photographer in forest",
  className = ""
}) {
  return (
    <div className={`photo-card-container ${className}`}>
      <div className="photo-card-shadow" />
      <div className="photo-card-white-layer" />
      <div className="photo-card">
        <img src={src} alt={alt} className="photo-card-image" />

        {/* Viewfinder corners */}
        <span className="corner top-left" />
        <span className="corner top-right" />
        <span className="corner bottom-left" />
        <span className="corner bottom-right" />

        {/* Central focus box */}
        <span className="focus-box" />
      </div>
    </div>
  );
}