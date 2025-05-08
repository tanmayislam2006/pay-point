import React from "react";
import NoBills from "../../assets/no-bills.svg";
import { useNavigate } from "react-router";

const NoBill = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center  text-center p-6">
      <img src={NoBills} alt="No Bills Found" className="w-64 h-64 md:w-11/12 mb-6" />
      <h2 className="text-2xl font-bold text-gray-800 mb-4">No Bills Found</h2>
      <p className="text-gray-600 mb-6">
        You currently have no pending bills to pay. Enjoy your day!
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-primary cursor-pointer text-white px-6 py-2 rounded-md "
      >
        Go Home
      </button>
    </div>
  );
};

export default NoBill;
