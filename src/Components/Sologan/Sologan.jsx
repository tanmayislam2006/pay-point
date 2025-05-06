import React from "react";
import SecurePayment from "../../assets/secure.jpeg";
import FastTarnsiction from "../../assets/fast-transiction.jpeg";
import GlobalResurch from "../../assets/global.jpeg";

const Sologan = () => {
  return (
    <div className="max-w-6xl mx-auto p-5 font-sans text-center">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Our Mission</h1>
      <p className="text-lg text-gray-600 max-w-sm md:max-w-xl text-center mx-auto mb-12">
        Empowering communities with seamless payment solutions. Together, we
        make transactions secure, fast, and reliable.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="p-6 rounded-lg shadow bg-white hover:shadow-xl transition-shadow duration-300">
          <img
            src={SecurePayment}
            alt="Secure Payments"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h2 className="text-2xl font-semibold mb-4 text-primary">
            Secure Payments
          </h2>
          <p className="text-gray-600 ">
            Experience the safest way to pay with our advanced encryption
            technology. Your security is our priority.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 rounded-lg shadow bg-white hover:shadow-xl transition-shadow duration-300">
          <img
            src={FastTarnsiction}
            alt="Fast Transactions"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h2 className="text-2xl font-semibold mb-4 text-primary">
            Fast Transactions
          </h2>
          <p className="text-gray-600 ">
            Say goodbye to delays. Our system ensures lightning-fast
            transactions, saving you time and effort.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 rounded-lg shadow bg-white hover:shadow-xl transition-shadow duration-300">
          <img
            src={GlobalResurch}
            alt="Global Reach"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h2 className="text-2xl font-semibold mb-4 text-primary">
            Global Reach
          </h2>
          <p className="text-gray-600 ">
            Connect with the world. Our platform supports payments across
            borders, making global transactions effortless.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sologan;
