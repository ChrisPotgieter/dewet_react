import '../styles/contactUs.css'
import { useEffect, useRef, useState } from 'react';
import PhotoCard from '../common/photoCard';
import ContactForm from '../common/ContactForm';

export default function ContactUs() {
 const lineRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

  
useEffect(() => {
  const element = lineRef.current;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setIsVisible(true);
      observer.unobserve(entry.target); // stop observing after it's visible
    }
  }, { threshold: 0.5 });

  if (element) observer.observe(element);

  return () => {
    if (element) observer.unobserve(element); // use captured reference
  };
}, []);

  return (
    <div className="container1">
   
  
      <div className="line-heading">
        <span className="light-span">Let's chat</span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>

      </div>

      <div className="contact-section">
        <PhotoCard />
        <ContactForm />
      </div>
    </div>
  );
}