
import "../styles/loadButton.css";

type LoadButtonProps = {
  label?: string;
  className?: string;
  onClick?: () => void;
};

export default function LoadButton({
  label = "Show More",
  className = "",
  onClick,
}: LoadButtonProps) {
  const isShowMore = /show\s*more/i.test(label);
  const rotation = isShowMore ? "rotate(90deg)" : "rotate(-90deg)";

  return (
    <div className={`btn-container ${className}`}>
      <div className="line left-line" />

      <button className="animated-button" onClick={onClick}>
        <svg
          viewBox="0 0 24 24"
          className="arr-2"
          style={{ transform: rotation }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
        </svg>

        <span className="text">{label}</span>
        <span className="circle" />

        <svg
          viewBox="0 0 24 24"
          className="arr-1"
          style={{ transform: rotation }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
        </svg>
      </button>

      <div className="line right-line" />
    </div>
  );
}
