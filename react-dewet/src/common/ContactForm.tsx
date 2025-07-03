
import '../styles/contactForm.css'
import { useEffect, useRef, useState } from 'react';




export default function ContactForm() {
    
  return (
    <div>

     <h1>Start the conversation </h1>   
     <br></br>
  <form className="contact-form">
  <div className="form-grid">
    <input type="text"  placeholder="First Name *" className="full"/>
    <input type="text"  placeholder="Last Name *" className="full"/>
    <input type="email" placeholder="Email *"          className="full"/>
    <input type="tel"   placeholder="Phone Number *"   className="full"/>
       <textarea rows={4} cols={40}  placeholder="Message *"   className="full"/>
   
  </div>
  <br></br>

  <button className="animated-button">
  <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
    ></path>
  </svg>
  <span className="text">Lets Connect</span>
  <span className="circle"></span>
  <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
    ></path>
  </svg>
</button>
</form>
   </div>
    

    
  );
}
