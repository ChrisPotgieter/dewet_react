import { motion } from "framer-motion";
import PhotoCard from "../../components/ui/PhotoCard";
import ContactForm from "./ContactForm";
import "./ContactUs.css";

const BG_PHOTO =
  "https://images.unsplash.com/photo-1513031300226-c8fb12de9ade?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export default function ContactUs() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg" style={{ backgroundImage: `url(${BG_PHOTO})` }} aria-hidden="true" />

      <div className="contact-inner">
        <motion.div
          className="contact-media"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <PhotoCard src={BG_PHOTO} />
        </motion.div>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
