import React from "react";
import { Link, useLoaderData } from "react-router";
import { motion } from "framer-motion";

const BillPage = () => {
  const allBill = useLoaderData();

  return (
    <div className="p-6">
      <h3 className="text-3xl font-bold text-center mb-6">Upcoming Bills</h3>
      <div className="max-w-5xl mx-auto">
        {allBill.map((bill, index) => (
          <motion.div
            key={bill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.3 }}
            className="rounded-lg shadow p-4 bg-pink-100 my-4 flex justify-between"
          >
            <div>
              <div className="flex items-center mb-4">
                <img
                  src={bill.icon}
                  alt={bill.bill_type}
                  className="w-10 h-10 mr-4"
                />
                <div>
                  <h4 className="text-xl font-semibold">{bill.organization}</h4>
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
              <Link
                to={`/billpage/${bill.id}`}
                className="bg-primary text-white font-bold cursor-pointer px-6 py-2 rounded-lg"
              >
                Pay
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BillPage;
