import React from "react";
import Logo from "../../assets/logo.png";
import Swiper from 'react-id-swiper';
const Hero = () => {
  const params = {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  };
  return (
    <div className="bg-primary py-40 flex">
      <div className="flex flex-col items-center lg:items-start lg:ml-10">
        <h1 className="text-2xl md:text-3xl font-bold max-w-lg text-center lg:text-left text-white">
          Pay Smarter. Live Better. Welcome to PayPoint.
        </h1>
        <div className="">
          <button className="btn bg-white text-primary">Start Now</button>
        </div>
      </div>
      <Swiper {...params}>
        <div>Slide #1</div>
        <div>Slide #2</div>
        <div>Slide #3</div>
        <div>Slide #4</div>
        <div>Slide #5</div>
      </Swiper>
    </div>
  );
};

export default Hero;
