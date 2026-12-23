import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useProfileContent } from "../../hooks/useSiteContent";
import "./Profile.css";

const SERVICES_TEXT =
  "We bring stories to life with professional cinematography and camera work. From intimate shots to epic scenes, we capture every moment with creativity and precision.";

/** White title line with an optional red second line. */
function ServicesTitle({ title, titleRed, as: Tag = "h2" }: { title: string; titleRed: string; as?: "h2" | "h3" }) {
  return (
    <Tag className="services-title">
      {title && <span className="services-title-line">{title}</span>}
      {titleRed && <span className="services-title-line services-title-red">{titleRed}</span>}
    </Tag>
  );
}

/** "Learn More" popup with the full bio; closes on Escape, the X, or a click outside. */
function BioModal({ title, titleRed, bio, onClose }: { title: string; titleRed: string; bio: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="bio-modal-overlay" onClick={onClose}>
      <motion.div
        className="bio-modal"
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="bio-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <ServicesTitle title={title} titleRed={titleRed} as="h3" />
        <p className="bio-modal-text">{bio}</p>
      </motion.div>
    </div>
  );
}

/** "Our Services": title from the admin, fixed intro text, Learn More popup with the bio, framed portrait. */
export default function Profile() {
  const profile = useProfileContent();
  const [bioOpen, setBioOpen] = useState(false);

  if (!profile) return null;
  const { title, titleRed, bio, portraitUrl } = profile;

  return (
    <section id="services" className="services">
      {portraitUrl && <div className="services-bg" style={{ backgroundImage: `url(${portraitUrl})` }} aria-hidden="true" />}

      <div className="services-inner">
        <motion.div
          className="services-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="services-eyebrow">
            <span className="services-eyebrow-text">Our Services</span>
            <span className="services-eyebrow-line" />
          </div>
          <ServicesTitle title={title} titleRed={titleRed} />
          <p className="services-text">{SERVICES_TEXT}</p>
          {bio && (
            <button className="services-learn-more" onClick={() => setBioOpen(true)}>
              Learn More <ArrowRight size={16} />
            </button>
          )}
        </motion.div>

        {portraitUrl && (
          <motion.div
            className="services-media"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="services-frame" aria-hidden="true" />
            <div className="services-photo">
              <img src={portraitUrl} alt={[title, titleRed].filter(Boolean).join(" ")} />
            </div>
          </motion.div>
        )}
      </div>

      {bioOpen && <BioModal title={title} titleRed={titleRed} bio={bio} onClose={() => setBioOpen(false)} />}
    </section>
  );
}
