import React, { use, useEffect, useState } from "react";
import { Navigate, useLoaderData, useNavigate, useParams } from "react-router";
import Loader from "../Loader/Loader";
import NoBill from "../NoBiill/NoBill";
import { PayContext } from "../../Context/PayContext";
import { toast } from "react-toastify";
import {
  addedBillInLocal,
  addedPaidBillList,
  getPaid,
} from "../Utilities/Utilities";

const BillDetailsPage = () => {
  const navigate = useNavigate("");
  let now = new Date();
  let date = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  let time = now.toLocaleTimeString();
  const payCode = Math.floor(100000 + Math.random() * 900000);
  const {
    balance,
    setBalance,
    total,
    setTotal,
    paymentMethod,
    setPaymentMethod,
  } = use(PayContext);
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
    return <NoBill></NoBill>;
  }

  const handlePayNow = () => {
    const getBillFormLocal = getPaid("billpay");
    const isPaid = getBillFormLocal.find(
      (localid) => localid == billDetails.id
    );
    if (isPaid) {
      return toast.warn("Already Bill Paid");
    } else {
      if (balance < billDetails?.amount) {
        return toast.error("Insufficient Balance");
      }
      const remaining = balance - billDetails?.amount;
      const lastTotal = total + billDetails?.amount;
      setTotal(lastTotal);
      setBalance(remaining);
      toast.success(`Bill Payment Successfully with ${paymentMethod}`);
      addedBillInLocal(billDetails?.id);
      const transaction = {
        id: billDetails?.id,
        date,
        time,
        payCode,
        paymentMethod,
      };
      addedPaidBillList(transaction);
      navigate("/mybill");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row md:py-20">
        {/*  Image */}
        <div className="relative md:w-1/2 flex justify-center items-center rounded-lg p-2">
          <img
            src={billDetails?.organization_image}
            alt={billDetails?.bill_type}
            className="rounded-lg w-max"
          />
          <img
            src={billDetails.icon}
            alt={billDetails.bill_type}
            className="w-16 h-16  absolute right-2 bottom-5"
          />
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {billDetails?.organization}
          </h2>
          <p className="text-lg text-gray-600 capitalize mb-2">
            {billDetails?.bill_type}
          </p>
          <p className="text-lg font-semibold text-gray-800 mb-2">
            Amount:{" "}
            <span className="text-primary">
              ৳{billDetails.amount.toLocaleString()}
            </span>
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

          {/* Payment Method*/}
          <div className="mb-4">
            <label
              htmlFor="paymentMethod"
              className="block text-gray-700 font-medium mb-2"
            >
              Select A Bank Card:
            </label>
            <select
              id="paymentMethod"
              onChange={(e) => setPaymentMethod(e.target.value)}
              value={paymentMethod}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
              required
            >
              <option value="City Bank">City Bank</option>
              <option value="BRAC Bank">BRAC Bank</option>
              <option value="Eastern Bank">Eastern Bank</option>
            </select>
          </div>

          <button
            onClick={handlePayNow}
            className="bg-primary cursor-pointer text-white px-6 py-2 rounded-lg"
          >
            Pay Bill
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillDetailsPage;
