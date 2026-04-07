import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Hero.scss';

const slides = [
  {
    title: "Забота о вашем здоровье",
    subtitle: "Современное оборудование и лучшие специалисты",
    image: "https://media.istockphoto.com/id/1158601206/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%BC%D1%8B-%D0%B7%D0%B0%D0%B1%D0%BE%D1%82%D0%B8%D0%BC%D1%81%D1%8F-%D0%BE-%D0%B2%D0%B0%D1%88%D0%B5%D0%BC-%D0%B7%D0%B4%D0%BE%D1%80%D0%BE%D0%B2%D1%8C%D0%B5.jpg?s=170667a&w=0&k=20&c=63INNKvx4EfkAcvsR5SX0vmsCqoFy_ARjwrgVVD19XY=",
    btnText: "Наши услуги"
  },
  {
    title: "Точная диагностика",
    subtitle: "Лаборатория экспертного класса",
    image: "https://nii-onco.ru/wp-content/uploads/2023/12/metody-luchevoj-diagnostiki-1-1024x683.jpg",
    btnText: "Анализы"
  },
  {
    title: "Комфорт и безопасность",
    subtitle: "Индивидуальный подход к каждому пациенту",
    image: "https://www.smart-soft.ru/data/images/collections/47/147/412.jpg?t=1601567242",
    btnText: "Записаться"
  }
];

const Hero = () => {
  return (
    <section className="hero">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="hero__slider"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="hero__slide" 
              style={{ backgroundImage: `linear-gradient(rgba(20, 40, 80, 0.6), rgba(20, 40, 80, 0.4)), url(${slide.image})` }}
            >
              <div className="container hero__content">
                <h1 className="hero__title">{slide.title}</h1>
                <p className="hero__subtitle">{slide.subtitle}</p>
                <button className="btn">{slide.btnText}</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;