import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/landing.css'
import Header from '../common/Header';
/*
const slidesData1 = [
  {
    title: "Rome, Italy",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image11.jpg",
    alt: "Rome"
  },
  {
    title: "London, England",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image10.jpg",
    alt: "London"
  },
  {
    title: "Paris, France",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image12.jpg",
    alt: "Paris"
  }
];*/


const slidesData2 = [
  {
    title: "Rome, Italy",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image11.jpg",
    alt: "Rome"
  },
  {
    title: "London, England",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image10.jpg",
    alt: "London"
  },
  {
    title: "Paris, France",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/image12.jpg",
    alt: "Paris"
  }
];

export default function Landing() {
  return (
    <div className="container">

      <Header/>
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
        {slidesData2.map((slide, index) => (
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
  );
}
