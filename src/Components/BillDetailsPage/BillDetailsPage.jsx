import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Loader from "../Loader/Loader";

const BillDetailsPage = () => {
  const allBill = useLoaderData();
  const { id } = useParams();
  const [billDetails, setBillDetails] = useState(null);

  useEffect(() => {
    const getBill = allBill.find((bill) => bill.id == id);
    if (getBill) {
      setBillDetails(getBill);
    }
  }, [id, allBill]);

  if (!billDetails) {
    return <Loader></Loader>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row md:py-20">
        {/* Left Section: Image */}
        <div className="md:w-1/2 flex justify-center items-center bg-gray-100 p-6">
          <img
            src={billDetails.icon}
            alt={billDetails.bill_type}
            className="w-32 h-32 object-contain"
          />
        </div>

        {/* Right Section: Details */}
        <div className="md:w-1/2 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {billDetails.organization}
          </h2>
          <p className="text-lg text-gray-600 capitalize mb-2">
            {billDetails.bill_type}
          </p>
          <p className="text-lg font-semibold text-gray-800 mb-2">
            Amount: <span className="text-primary">৳{billDetails.amount.toLocaleString()}</span>
          </p>
          <p className="text-lg text-gray-600 mb-4">
            Due Date:{" "}
            <span className="font-semibold text-gray-800">
              {new Date(billDetails["due-date"]).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </p>
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500">
            Pay Bill
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillDetailsPage;
