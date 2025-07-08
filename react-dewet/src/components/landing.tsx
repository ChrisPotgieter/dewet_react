import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation,Autoplay } from 'swiper/modules';
import '../styles/landing.css'
import Header from '../common/Header';

const slidesData1 = [
  {
    title: "Moments that \nlast forever",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo5.jpg",
    alt: "Rome"
  },
  {
    title: "Light.\n Lens.\n Life",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo6.jpg",
    alt: "London"
  },
  {
    title: "Framing stories,\n one shot at a \ntime",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo7.jpg",
    alt: "Paris"
  }
  ,
  {
    title: "Where emotion meets composition",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo8.jpg",
    alt: "Paris"
  }
];


const slidesData2 = [
  {
    title: "Moments that last forever",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo1.jpg",
    alt: "Rome"
  },
  {
    title: "Light. Lens. Life",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo2.jpg",
    alt: "London"
  },
  {
    title: "Framing stories, one shot at a time",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo3.jpg",
    alt: "Paris"
  }
  ,
  {
    title: "Where emotion meets composition",
    description: "Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum...",
    image: "./images/photo4.jpg",
    alt: "Paris"
  }
];

export default function Landing(props) {
  return (
   <section {...props} className="landing">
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
