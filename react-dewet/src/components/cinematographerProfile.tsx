

import { motion } from "framer-motion";
/*import {
  Film,
  Camera,
  Lightbulb,
  Users,
  Settings,
  Globe,
} from "lucide-react";*/
import '../styles/CinematographerProfile.css'

/*const strengths = [
  {
    icon: Film,
    title: "Cinematic Visual Storytelling",
    desc:
      "Skilled in translating scripts, treatments, or brand concepts into compelling visual language using light, lens, and motion.",
  },
  {
    icon: Camera,
    title: "Expert Camera Operation",
    desc:
      "Proficient in operating digital cinema cameras (RED, ARRI, Blackmagic, Sony, Canon) across a wide range of environments—from handheld and gimbal to dolly and drone setups.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design & Control",
    desc:
      "Experienced in shaping mood and tone through natural and artificial lighting setups for both indoor and outdoor shoots.",
  },
  {
    icon: Users,
    title: "On-Set Collaboration",
    desc:
      "Works seamlessly with directors, producers, art departments, and gaffers to support creative intent while maintaining technical excellence.",
  },
  {
    icon: Settings,
    title: "Technical Proficiency",
    desc:
      "Deep understanding of lenses, frame rates, codecs, color science, and shot composition; fluent in pre-production planning and post-production pipelines.",
  },
  {
    icon: Globe,
    title: "Adaptable & Location-Ready",
    desc:
      "Comfortable shooting in fast-paced, high-pressure environments including remote locations, studios, and live sets.",
  },
];
*/
export default function CinematographerProfile() {
  return (
    <motion.div
      className="profile-wrapper"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="profile-title">Cinematographer &amp; Camera Operator</h1>

      <p className="profile-description">
       Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum
     
     Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum
      </p>

     {/**  <div className="strength-grid">
        {strengths.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            className="strength-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Icon className="strength-icon" />
            <div>
              <h3 className="strength-title">{title}</h3>
              <p className="strength-desc">{desc}</p>
            </div>
          </motion.div>
        ))}
      </div>*/}
    </motion.div>
  );
}
