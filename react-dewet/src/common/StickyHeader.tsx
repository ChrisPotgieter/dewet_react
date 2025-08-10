import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import "../styles/stickyHeader.css";

export default function StickyHeader() {
  //const [hidden] = useState(true);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) =>  console.log(latest));

  /* Animation variants */
  const variants = {
    visible: { y: 0,    opacity: 1, transition: { duration: 0.25 } },
    hidden:  { y: -80,  opacity: 0, transition: { duration: 0.25 } },
  };
  

  return (
    <motion.header
  className="header-wrapper"
  initial="hidden"
  animate="visible"
  variants={variants}
>
   <div className="nav-bar">
<div className="logo-style1">
  <img className="home-icon1" src="/logo.svg" alt="logo" />

</div>

  <div className="nav-links">
    <a href="#" className="nav-link">About</a>
    <a href="#" className="nav-link">Behind The Lens</a>
    <a href="#" className="nav-link">Past Work</a>
     <a href="#" className="nav-link">Testimonials</a>
      <a href="#" className="nav-link">Contact</a>
  </div>
</div>
    </motion.header>
  );
}
