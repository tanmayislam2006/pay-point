import React from "react";
import Visa from "../../assets/visa.jpeg";
import Master from "../../assets/master.png";
import Bank from "../../assets/bank.png";
import Bkash from "../../assets/bkash.png";
import Nagad from "../../assets/nagad.png";
import Rocket from "../../assets/roocket.png";

const PaymentGateWay = () => {
  return (
    <div className="p-6">
      <h3 className="text-3xl font-bold text-center mb-6">
        We support the most flexible payment systems
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
        {/* Card 1: Credit Cards */}
        <div className="rounded-lg shadow-md p-4 text-center">
          <div className="flex justify-center items-center">
            <img src={Visa} alt="Visa" className="w-16 h-16 " />
            <img src={Master} alt="Visa" className="w-16 h-12 " />
          </div>
          <h4 className="text-xl font-semibold mb-2">Credit or Debit Cards</h4>
          <p className="text-gray-600">Visa, MasterCard, and more</p>
        </div>
        {/* Card 2: Digital Wallets */}
        <div className="rounded-lg shadow-md p-4 text-center">
          <div className="flex justify-center items-center">
            <img src={Bkash} alt="Visa" className="w-16 h-16 " />
            <img src={Nagad} alt="Visa" className="w-36 h-24 " />
            <img src={Rocket} alt="Visa" className="w-16 h-16 " />
          </div>
          <h4 className="text-xl font-semibold mb-2">Digital Wallets</h4>
          <p className="text-gray-600">Bkash, Nagad, Rocket</p>
        </div>
        {/* Card 3: Bank Transfers */}
        <div className="rounded-lg shadow-md p-4 text-center">
          <img src={Bank} alt="MasterCard" className="w-16 h-16 mx-auto mb-4" />
          <h4 className="text-xl font-semibold mb-2">Bank Transfers</h4>
          <p className="text-gray-600">Secure and fast transactions</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateWay;
