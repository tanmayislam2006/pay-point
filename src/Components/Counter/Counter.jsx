import React from "react";
import CountUp from "react-countup";
import Company from "../../assets/company.webp";
import Users from "../../assets/users.jpeg";
import Reviews from "../../assets/success-review.png";
import Staffs from "../../assets/success-staffs.png";

const Counter = () => {
  const commonClass =
    "bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center text-center ";
  return (
    <div className="w-4/5 md:3/5 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      <div className={commonClass}>
        <img src={Company} className="w-14 h-14" alt="" />
        <h3 className="text-4xl font-bold">
          <CountUp
            end={20}
            enableScrollSpy={true}
            scrollSpyDelay={0}
            duration={5}
          ></CountUp>{" "}
          +
        </h3>
        <p className="text-gray-600 mt-2 text-lg">Toatal Company</p>
      </div>
      <div className={commonClass}>
        <img src={Users} className="w-14 h-14" alt="" />
        <h3 className="text-4xl font-bold">
          <CountUp
            end={500}
            enableScrollSpy={true}
            scrollSpyDelay={5}
            duration={5}
          ></CountUp>{" "}
          +
        </h3>
        <p className="text-gray-600 mt-2 text-lg">User Join</p>
      </div>
      <div className={commonClass}>
        <img src={Staffs} alt="" />
        <h3 className="text-4xl font-bold">
          <CountUp
            enableScrollSpy={true}
            scrollSpyDelay={10}
            end={330}
            duration={5}
          ></CountUp>{" "}
          +
        </h3>
        <p className="text-gray-600 mt-2 text-lg">Toatal Staffs</p>
      </div>
      <div className={commonClass}>
        <img src={Reviews} alt="" />
        <h3 className="text-4xl font-bold">
          <CountUp
            enableScrollSpy={true}
            scrollSpyDelay={15}
            end={430}
            duration={5}
          ></CountUp>{" "}
          +
        </h3>
        <p className="text-gray-600 mt-2 text-lg">Toatal Reviews</p>
      </div>
    </div>
  );
};

export default Counter;
