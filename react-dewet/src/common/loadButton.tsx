import React from "react";
import '../styles/loadButton.css'

export default function LoadButton({ label = "Show More", href = "#", className = "" ,onClick}) {
  return (

    
    <div className={`btn-container ${className}`}>
      <div className="line left-line" />

        <button type="button"
          className={`btn-content`}
          onClick={onClick}>
      <a className="btn-content" href={href}>
        <span className="btn-title">{label}</span>
        <span className="icon-arrow-down" aria-hidden>
          <svg width="66" height="43" viewBox="0 0 66 43" xmlns="http://www.w3.org/2000/svg">
            <g id="arrow" fill="none" fillRule="evenodd">
              <path id="arrow-icon-one" d="M40.15 3.89L43.98.14a.47.47 0 01.68 0l21.02 20.65a.94.94 0 010 1.33L44.66 42.86a.47.47 0 01-.68 0l-3.82-3.75a.46.46 0 01.01-.66L56.99 21.86a.47.47 0 000-.67L40.15 4.61a.46.46 0 01.01-.66z" fill="#fff" />
              <path id="arrow-icon-two" d="M20.15 3.89L23.98.14a.47.47 0 01.68 0l21.02 20.65a.94.94 0 010 1.33L24.66 42.86a.47.47 0 01-.68 0l-3.82-3.75a.46.46 0 01.01-.66L36.99 21.86a.47.47 0 000-.67L20.15 4.61a.46.46 0 01.01-.66z" fill="#fff" />
              <path id="arrow-icon-three" d="M.15 3.89L3.98.14a.47.47 0 01.68 0l21.02 20.65a.94.94 0 010 1.33L4.66 42.86a.47.47 0 01-.68 0L.16 39.11a.46.46 0 01.01-.66L16.99 21.86a.47.47 0 000-.67L.15 4.61a.46.46 0 01.01-.66z" fill="#fff" />
            </g>
          </svg>
        </span>
      </a>
</button>
      <div className="line right-line" />
    </div>
  );
}