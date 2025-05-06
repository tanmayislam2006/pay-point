import React from 'react';
import { useLoaderData } from 'react-router';

const BillPage = () => {
    const allBill=useLoaderData()
    return (
        <div className="p-6">
        <h3 className="text-3xl font-bold text-center mb-6">Upcoming Bills</h3>
        <div className="max-w-5xl mx-auto">
          {allBill.map((bill) => (
            <div key={bill.id} className="rounded-lg shadow p-4 bg-pink-100 my-4">
              <div className="flex items-center mb-4">
                <img src={bill.icon} alt={bill.bill_type} className="w-10 h-10 mr-4" />
                <div>
                  <h4 className="text-xl font-semibold">{bill.organization}</h4>
                  <p className="text-gray-600 capitalize">{bill.bill_type}</p>
                </div>
              </div>
              <p className="text-gray-800 font-bold">Amount: ৳{bill.amount}</p>
              <p className="text-gray-600">
                Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
};

export default BillPage;