// Upload a file to Firebase Storage or paste a URL; the resulting URL is passed to `onChange`.
// Four modes toggled by a pill switcher:
//   "image-upload"  – upload an image file to Firebase Storage
//   "image-url"     – paste an image URL
//   "video-upload"  – upload a video file to Firebase Storage
//   "video-url"     – paste a video URL

import { useState, useCallback, useRef } from "react";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";
import { isVideoUrl } from "../../lib/media";
import Spinner from "./Spinner";

type MediaMode = "image-upload" | "image-url" | "video-upload" | "video-url";

type MediaUploaderProps = {
  value: string;
  onChange: (url: string) => void;
  /** Folder in Firebase Storage to upload into. */
  storagePath?: string;
  /** Hide the video modes. */
  imageOnly?: boolean;
};

const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;

const ALL_MODES: { key: MediaMode; icon: string; label: string }[] = [
  { key: "image-upload", icon: "ti-photo-up",     label: "Upload Image" },
  { key: "image-url",    icon: "ti-link",          label: "Image URL"    },
  { key: "video-upload", icon: "ti-video-plus",    label: "Upload Video" },
  { key: "video-url",    icon: "ti-brand-youtube", label: "Video URL"    },
];

export default function MediaUploader({
  value,
  onChange,
  storagePath = "uploads",
  imageOnly = false,
}: MediaUploaderProps) {
  const MODES = imageOnly
    ? ALL_MODES.filter(m => m.key === "image-upload" || m.key === "image-url")
    : ALL_MODES;
  const [mode, setMode] = useState<MediaMode>("image-upload");
  const [progress, setProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isVideoMode  = mode === "video-upload" || mode === "video-url";
  const isUploadMode = mode === "image-upload"  || mode === "video-upload";
  const accept       = isVideoMode ? "video/*" : "image/*";

  const switchMode = (next: MediaMode) => {
    setMode(next);
    setError(null);
    setProgress(null);
    // Clear value when crossing the image ↔ video boundary
    const nextIsVideo = next === "video-upload" || next === "video-url";
    if (nextIsVideo !== isVideoMode) onChange("");
  };

  const uploadFile = useCallback(
    (file: File) => {
      setError(null);
      if (file.size > MAX_UPLOAD_BYTES) { setError("File exceeds 200 MB limit."); return; }

      const ext      = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const sRef     = ref(storage, `${storagePath}/${fileName}`);
      const task     = uploadBytesResumable(sRef, file);

      setUploading(true);
      setProgress(0);

      task.on(
        "state_changed",
        (snap) => setProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
        (err) => {
          setError(`Upload failed: ${err.message}`);
          setUploading(false);
          setProgress(null);
        },
        async () => {
          onChange(await getDownloadURL(task.snapshot.ref));
          setUploading(false);
          setProgress(null);
        }
      );
    },
    [storagePath, onChange]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (!isUploadMode) return;
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const isVideoValue = value && isVideoUrl(value);

  return (
    <div className="ap-media-uploader">

      {/* ── Mode switcher ── */}
      <div className="ap-mode-switcher">
        {MODES.map(({ key, icon, label }) => (
          <button
            key={key}
            className={`ap-mode-btn${mode === key ? " active" : ""}`}
            onClick={() => switchMode(key)}
            type="button"
            disabled={uploading}
            title={label}
          >
            <i className={`ti ${icon}`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* ── URL input modes ── */}
      {(mode === "image-url" || mode === "video-url") && (
        <>
          <label className="ap-label">{isVideoMode ? "Video URL" : "Image URL"}</label>
          <input
            className="ap-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              isVideoMode
                ? "https://... (mp4, webm, mov)"
                : "https://images.pexels.com/..."
            }
          />
        </>
      )}

      {/* ── Upload modes ── */}
      {isUploadMode && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <div
            className={`ap-dropzone${dragOver ? " dragover" : ""}${uploading ? " uploading" : ""}`}
            onClick={() => !uploading && inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && !uploading && inputRef.current?.click()}
            aria-label={`Upload ${isVideoMode ? "video" : "image"}`}
          >
            {uploading ? (
              <div className="ap-dropzone-inner">
                <Spinner />
                <span style={{ fontSize: 12, color: "rgba(232,228,222,0.6)", marginLeft: 8 }}>
                  Uploading…
                </span>
              </div>
            ) : (
              <div className="ap-dropzone-inner">
                <i
                  className={`ti ${isVideoMode ? "ti-video-plus" : "ti-photo-up"}`}
                  style={{ fontSize: 20, color: "var(--accent, #E50914)" }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: 12, color: "rgba(232,228,222,0.45)", marginLeft: 10 }}>
                  Drop {isVideoMode ? "video" : "image"} here, or{" "}
                  <span style={{ color: "var(--accent, #E50914)", textDecoration: "underline" }}>browse</span>
                </span>
              </div>
            )}
          </div>

          {/* Progress bar */}
          {progress !== null && (
            <div className="ap-progress-wrap">
              <div className="ap-progress-bar" style={{ width: `${progress}%` }} />
              <span className="ap-progress-label">{progress}%</span>
            </div>
          )}
        </>
      )}

      {/* ── Error ── */}
      {error && (
        <div style={{ fontSize: 12, color: "#f09595", marginTop: 6 }}>
          <i className="ti ti-alert-circle" aria-hidden="true" /> {error}
        </div>
      )}

      {/* ── Preview ── */}
      {value && !uploading && (
        isVideoValue ? (
          <div className="ap-video-preview">
            <video
              src={value}
              controls
              muted
              playsInline
              preload="metadata"
            />
          </div>
        ) : (
          <div className="ap-img-preview-wrap">
            <img src={value} alt="preview" />
          </div>
        )
      )}
    </div>
  );
}