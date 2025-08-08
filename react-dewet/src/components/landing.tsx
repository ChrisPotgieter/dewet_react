import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/landing.css'
import Header from '../common/Header';

const slidesData1 = [
  {
    title: "Moments that \nlast forever",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/4819430/pexels-photo-4819430.jpeg",
    alt: "Rome"
  },
  {
    title: "Light.\n Lens.\n Life",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/9823727/pexels-photo-9823727.jpeg",
    alt: "London"
  },
  {
    title: "Framing stories,\n one shot at a \ntime",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/13316873/pexels-photo-13316873.jpeg",
    alt: "Paris"
  }
  ,
  {
    title: "Where emotion meets composition",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/937627/pexels-photo-937627.jpeg",
    alt: "Paris"
  }
];


const slidesData2 = [
  {
    title: "Moments that last forever",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/305086/pexels-photo-305086.jpeg",
    alt: "Rome"
  },
  {
    title: "Light. Lens. Life",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/1738636/pexels-photo-1738636.jpeg",
    alt: "London"
  },
  {
    title: "Framing stories, one shot at a time",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/1484771/pexels-photo-1484771.jpeg",
    alt: "Paris"
  }
  ,
  {
    title: "Where emotion meets composition",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "https://images.pexels.com/photos/1540983/pexels-photo-1540983.jpeg",
    alt: "Paris"
  }
];

type LandingProps = React.HTMLAttributes<HTMLElement>;

export default function Landing(props: LandingProps) {
  return (
   <section {...props} className="landing">
      <Header/>
    <div className="container">

    
       <Swiper
        className="image-slider1"
        direction="vertical"
        modules={[Navigation,Autoplay]}
        loop
         autoplay={{
          delay: 5000,
          disableOnInteraction: false
        }}
      >
        {slidesData2.map((slide, index) => (
          <SwiperSlide key={`image-${index}`}>
            <div className="img-slide">
              <h1>{slide.title}</h1>
              
               <div className="wrapper">
   
  
</div>
              <img src={slide.image} alt={slide.alt} />
              <div className="overlay" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      
      <Swiper
        className="image-slider2"
        direction="vertical"
        modules={[Navigation,Autoplay]}
        loop
         autoplay={{
          delay: 5000,
          reverseDirection: true,
          disableOnInteraction: false
        }}
      >
        {slidesData1.map((slide, index) => (
          <SwiperSlide key={`image-${index}`}>
            <div className="img-slide">
                <h1>{slide.title}</h1>
              <img src={slide.image} alt={slide.alt} />
              <div className="overlay" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>);
}
