import React, { useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import { getPaid, getPaidBill } from "../../Components/Utilities/Utilities";
import Aos from "aos";
import NoBill from "../../Components/NoBiill/NoBill";
import { PayContext } from "../../Context/PayContext";

const Transiction = () => {
  const allBill = useLoaderData();
  const paidBillIds = getPaid();
  const transictions = getPaidBill("paidBillList");

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const paidBills = allBill?.filter((bill) => paidBillIds.includes(bill.id));

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6">
        Transaction History
      </h2>
      {paidBills.length > 0 ? (
        <div className="">
          {paidBills.map((bill) => {
            const transaction = transictions.find(
              (payment) => payment.id == bill.id
            );
            return (
              <Link to={`/billpage/${bill.id}`}
                data-aos="fade-left"
                key={bill.id}
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col lg:flex-row my-5 justify-between"
              >
                {/* icon */}
                <div className="flex items-center mb-4">
                  <img
                    src={bill.icon}
                    alt={bill.bill_type}
                    className="w-12 h-12 mr-4"
                  />
                  <div>
                    <h4 className="text-xl font-semibold">
                      {bill.organization}
                    </h4>
                    <p className="text-gray-600 capitalize">{bill.bill_type}</p>
                  </div>
                </div>

                {/*details */}
                <p className="text-gray-800 font-bold mb-2">
                  Amount: ৳{bill.amount.toLocaleString()}
                </p>
                <div className="">
                  <p className="text-gray-600 mb-4">
                    Paid On:{" "}
                    <span className="font-semibold text-gray-800">
                      {transaction?.date} at {transaction?.time}
                    </span>
                  </p>
                  <p className="font-semibold text-gray-800">
                    Pay With {transaction.paymentMethod} Bank Card
                  </p>
                </div>

                <span className="bg-green-100 text-green-800 text-sm font-medium px-4 py-2 rounded-full self-start">
                  Paid
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <NoBill />
      )}
    </div>
  );
};

export default Transiction;
