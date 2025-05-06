import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import images
import Wifi from "../../assets/wifi.jpg";
import Gas from "../../assets/gas.jpeg";
import Water from "../../assets/water.jpeg";
import Electricity from "../../assets/electricity.jpeg";

const Slider = () => {
  return (
    <div className="w-full md:w-1/2 mx-auto">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {/* Slide 1: Wi-Fi */}
        <SwiperSlide>
          <div className="p-4 bg-white rounded-lg shadow-md text-center">
            <img src={Wifi} alt="Wi-Fi" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h3 className="text-lg font-bold">Stay connected & save more with our Wi-Fi!</h3>
          </div>
        </SwiperSlide>

        {/* Slide 2: Gas */}
        <SwiperSlide>
          <div className="p-4 bg-white rounded-lg shadow-md text-center">
            <img src={Gas} alt="Gas" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h3 className="text-lg font-bold">Cook smart, save smart – gas bill cashback!</h3>
          </div>
        </SwiperSlide>

        {/* Slide 3: Water */}
        <SwiperSlide>
          <div className="p-4 bg-white rounded-lg shadow-md text-center">
            <img src={Water} alt="Water" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h3 className="text-lg font-bold">Clean water, clean savings every month!</h3>
          </div>
        </SwiperSlide>

        {/* Slide 4: Electricity */}
        <SwiperSlide>
          <div className="p-4 bg-white rounded-lg shadow-md text-center">
            <img src={Electricity} alt="Electricity" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h3 className="text-lg font-bold">Powering homes with cashback benefits!</h3>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
