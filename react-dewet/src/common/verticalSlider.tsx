
import { Swiper, SwiperSlide } from 'swiper/react';


const slidesData = [
  {
    title: "test",
    color:"purple",
    image:"./images/image11.jpg",
    alt:"aaaaaaaa"
  },
  {
    title: "RRRR",
    color:"purple",
    image:"./images/image10.jpg",
    alt:"aaaaaaaa"
  },
  {
    title: "QQQQ",
    color:"purple",
    image:"./images/image12.jpg",
    alt:"aaaaaaaa"
  }
];

export default function VerticalSlider() {

  return (
    <Swiper
     spaceBetween={50}
      slidesPerView={3}
      direction="vertical"
      speed={800}
      loop={true}
      >
          {slidesData.map((slide, index) => (
            <SwiperSlide key = {index}>
      <div className='slide-container'>
        <div className='info'>
          <h1 data-color={slide.color}>{slide.title}</h1>
          <p>{slide.title}</p>
        </div>
        <div className="item">
          <div className={`circle animated-circle
          `} data-item={slide.color}></div>
          <img src={slide.image} alt={slide.alt}/>
        </div>
      </div>
      </SwiperSlide>
          ))}
      
    </Swiper>
  );
}