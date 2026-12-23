import "./PhotoCard.css";

type PhotoCardProps = {
  src?: string;
  alt?: string;
  className?: string;
};

const DEFAULT_PHOTO =
  "https://images.unsplash.com/photo-1513031300226-c8fb12de9ade?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

/** Framed camera photo with glowing red accent border, viewfinder corners, and pulsing focus reticle. */
export default function PhotoCard({
  src = DEFAULT_PHOTO,
  alt = "Cinematographer looking through camera lens",
  className = "",
}: PhotoCardProps) {
  return (
    <div className={`photo-card-container ${className}`.trim()}>
      <div className="photo-card-frame" aria-hidden="true" />
      <div className="photo-card">
        <img src={src} alt={alt} className="photo-card-image" />
        <div className="photo-card-vignette" aria-hidden="true" />

        <span className="corner top-left" aria-hidden="true" />
        <span className="corner top-right" aria-hidden="true" />
        <span className="corner bottom-left" aria-hidden="true" />
        <span className="corner bottom-right" aria-hidden="true" />

        <span className="focus-box" aria-hidden="true" />
      </div>
    </div>
  );
}
