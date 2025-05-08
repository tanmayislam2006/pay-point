import React from "react";
import Slider from "../Slider/Slider";
import CoolBg from "../../assets/cool-bg.png";
const Hero = () => {
  return (
    <div className="bg-cover bg-center bg-no-repeat rounded-kg py-40 flex flex-col-reverse md:flex-row"
      style={{ backgroundImage: `url(${CoolBg})` }}>
      <div className="flex flex-col justify-center items-center lg:items-start lg:ml-10 gap-3">
        <h1 className="text-2xl md:text-4xl font-bold max-w-lg text-center lg:text-left text-white">
          Pay Smarter. Live Better. Welcome to PayPoint.
        </h1>
        <div className="">
          <button className="btn bg-white text-primary">Start Now</button>
        </div>
      </div>
      <Slider></Slider>
    </div>
  );
};

export default Hero;
