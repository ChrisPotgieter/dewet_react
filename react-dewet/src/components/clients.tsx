
import '../styles/clients.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

const testimonialsData = [
  {
    text: "De Wet’s work is like a good boerie roll — simple, lekker, and always hits the spot. He doesn’t miss a beat, or a braai flame.",
    author: "Nelia Joubert-Hartman",
    role: "Chief Firestarter, Fire & Feast SA"
  },
  {
    text: "De Wet shows up like that one mate who brings the tongs *and* the vibes — calm under pressure and always flipping gold.",
    author: "Renaldo Schwark",
    role: "Editor, Food & Flame Magazine"
  },
  {
    text: "If storytelling was a braai, De Wet’s the guy who keeps the fire going, the drinks cold, and the stories sizzling. Pure magic.",
    author: "Rozanne McKenzie",
    role: "TV Host & Weekend Braaimaster"
  }
];

const clients = [
  {
    title: "ViaTV",
    image: "https://www.viatv.co.za/images/svgs/logo-via-2.svg",
    url: "https://www.viatv.co.za/",
        bgColor: "#ffffff",
    size: 120
  },
  {
    title: "KykNet",
    image: "https://cdn-kyknet.dstv.com/images/ChannelLogo/2024/09/10/501771/5/1725971133-52_Channel_logo.webp",
    url: "https://www.dstv.com/kyknet/af-za/home",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Showmax",
    image: "https://dlvjpsxz62zol.cloudfront.net/wp-content/uploads/2024/06/showmax_logo.png",
    url: "https://www.showmax.com/za",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Lizette Strydom Films",
    image: "https://lizettestrydomfilms.com/wp-content/uploads/2024/10/LSF-Logo.png",
    url: "https://lizettestrydomfilms.com/",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Saliwe Productions",
    image: "https://saliweproductions.co.za/wp-content/uploads/2021/08/2-white-1.png",
    url: "https://saliweproductions.co.za/",    bgColor: "#000000ff",
    size: 120
  },
  {
    title: "Showtime Management",
    image: "https://showtime.co.za/wp-content/uploads/2020/08/showtime_logo_1x.webp",
    url: "https://showtime.co.za/",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "South African Tourism",
    image: "https://www.southafrica.net/42478742.svg",
    url: "https://www.southafrica.net/za/en/corporate",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "POP24",
    image: "https://www.media24.com/wp-content/uploads/2023/12/Media-24-Color.png.webp",
    url: "https://www.media24.com/lifestyle-tv/pop24/",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Projucer",
    image: "https://projucer.com/static/images/projucer.png",
    url: "https://projucer.com/",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Food Trail South Africa",
    image: "https://images.squarespace-cdn.com/content/v1/64dcaaaad371f7362336262f/dd6fd7d2-3d1d-44b0-b9d9-37f50daefa0b/foodtrailsouthafricalogo1500px.png?format=1500w",
    url: "https://www.foodtrailsouthafrica.com/recipes",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "Forum",
    image: "https://www.forumgroupevents.com.au/wp-content/uploads/2019/09/FORUM-GROUP-IDENTITY-HORIZONTAL-V2-400.png",
    url: "https://forumgroupevents.com.au/",    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "RSI",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/RSI-Logo.svg/768px-RSI-Logo.svg.png?20250119011639",
    url: "https://www.rsi.ch/",   
    bgColor: "#ffffff",
    size: 120
  },
  {
    title: "NamSnails",
    image: "https://static.wixstatic.com/media/769a68_73ee67bb979946b39b8e7e20e049443d~mv2.jpg/v1/fill/w_318,h_234,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/769a68_73ee67bb979946b39b8e7e20e049443d~mv2.jpg",
    url: "https://www.namsnailfarming.com/",    
    bgColor: "#ffffff",
    size: 120
  },
];

export default function Clients() {
  const [windowWidth, setWindowWidth] = useState(0);

useEffect(() => {
  const handleResize = () => setWindowWidth(window.innerWidth);
  handleResize(); // set initially
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
/*   const lineRef = useRef(null);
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
}, []);*/

const settings = {
  infinite: true,
  speed: 3000,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear",
  slidesToShow: windowWidth < 600 ? 3 : 6,
  slidesToScroll: 1,
  arrows: false,
};



  return (
    <div  className="pContainer">
      <br></br>
   {/*  <div className="line-heading">
        <span className="light-span">Whose eye is behind the lens ? </span>
        <div
          ref={lineRef}
          className={`horizontal-line ${isVisible ? 'animate' : ''}`}
        ></div>
      </div>
 */}
        <section className="testimonials">
      <h2 className="section-title">What our clients are saying</h2>
      <div className="testimonials-wrapper">
        {testimonialsData.map((item, index) => (
          <div className="testimonial-card" key={index}>
  <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
  <p className="testimonial-text">“{item.text}”</p>
  <div className="testimonial-author">
    <strong>{item.author}</strong>
    <span>{item.role}</span>
  </div>
</div>
        ))}
      </div>
    </section>

    <div className="client-slider-container">
      <Slider {...settings}>
        {clients.map((client, index) => {
          const size = client.size || 90;
          const bgColor = client.bgColor || "#fff";

          return (
            <div
              key={index}
              className="client-slide"
              title={client.title} // Tooltip
            >
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="client-card"
                style={{
                  backgroundColor: bgColor,
                }}
              >
                <img src={client.image} alt={client.title} width={size} height={size}/>
              </a>
            </div>
          );
        })}
      </Slider>
    </div>

     
    
    
 </div> );
}
