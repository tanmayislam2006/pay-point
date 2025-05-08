import React, { use, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import "aos/dist/aos.css";
import AOS from "aos";
import { getPaid } from "../../Components/Utilities/Utilities";
import { PayContext } from "../../Context/PayContext";

const BillPage = () => {
  const allBill = useLoaderData();
  const paidBillIds = getPaid("billpay");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { total } = use(PayContext);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const filteredBills =
    selectedCategory === "all"
      ? allBill
      : allBill.filter((bill) => bill.bill_type === selectedCategory);

  return (
    <div className="p-6">
      <h3 className="text-3xl font-bold text-center mb-6">Upcoming Bills</h3>

      <div className="mb-6 flex justify-between ">
        <h3 className="hidden md:block text-xl">Bills</h3>
        <div className="md:flex justify-between gap-4 items-center">
          <p className="text-xl font-bold">Total Pay : {total}</p>
          <label htmlFor="category" className="mr-4 font-semibold">
            Sort by Category:
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2"
          >
            <option value="all">All</option>
            <option value="electricity">Electricity</option>
            <option value="gas">Gas</option>
            <option value="internet">Internet</option>
            <option value="college fee">College Fee</option>
            <option value="tuition">Tuition</option>
            <option value="credit card bill">Credit Card Bill</option>
          </select>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {filteredBills.map((bill) => {
          const isPaid = paidBillIds.includes(bill.id);
          return (
            <div
              key={bill.id}
              data-aos="fade-left"
              className={`rounded-lg shadow p-4 ${
                isPaid ? "bg-green-100" : "bg-pink-100"
              } my-4 flex justify-between`}
            >
              <div>
                <div className="flex items-center mb-4">
                  <img
                    src={bill.icon}
                    alt={bill.bill_type}
                    className="w-10 h-10 mr-4"
                  />
                  <div>
                    <h4 className="text-xl font-semibold">
                      {bill.organization}
                    </h4>
                    <p className="text-gray-600 capitalize">{bill.bill_type}</p>
                  </div>
                </div>
                <p className="text-gray-800 font-bold my-1">
                  Amount: ৳{bill.amount.toLocaleString()}
                </p>
                <p className="text-gray-600">
                  Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center md:mr-16">
                {isPaid ? (
                  <span className="text-green-600 text-2xl font-bold">✅</span>
                ) : (
                  <Link
                    to={`/billpage/${bill.id}`}
                    className="bg-primary text-white font-bold cursor-pointer px-6 py-2 rounded-lg"
                  >
                    Pay
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BillPage;
