import React, { useContext, useEffect } from "react";
import { PayContext } from "../../Context/PayContext";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Aos from "aos";
import "aos/dist/aos.css";
import { getPaidBill } from "../Utilities/Utilities";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { user, balance, paid } = useContext(PayContext);
  const getPaidBills = getPaidBill("paidBillList");
  const lastIndex = getPaidBills.length - 1;
  const lastPayment =getPaidBills[lastIndex]



  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const spendingData = [
    { month: "January", amount: 1500 },
    { month: "February", amount: 1300 },
    { month: "March", amount: 7000 },
    { month: "April", amount: 1400 },
    { month: "May", amount: 3700 },
    { month: "June", amount: 2400 },
    { month: "July", amount: 1700 },
    { month: "August", amount: 8400 },
  ];

  const chartData = {
    labels: spendingData.map((data) => data.month),
    datasets: [
      {
        label: "Monthly Expenses (৳)",
        data: spendingData.map((data) => data.amount),
        backgroundColor: "#FF2D55",
      },
    ],
  }; 

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Spending Trends Over Time",
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6" data-aos="fade-down">
        Dashboard
      </h2>
      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-up"
      >
        <h3 className="text-2xl font-bold mb-4">
          Welcome, {user?.displayName || "User"}!
        </h3>
        <p className="text-gray-600">
          Email: {user?.email || "example@email.com"}
        </p>
        <p className="text-gray-600">
          Current Balance: ৳{balance.toLocaleString()}
        </p>
      </div>

      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-right"
      >
        <h3 className="text-2xl font-bold mb-4">Recent Transactions</h3>
        {paid.length > 0 ? (
          <ul>
            {/* {getPaidBills.map((transaction, index) => (
              <li key={index} className="mb-2">
                <p className="text-gray-800 font-bold">
                  {transaction.date} - {transaction?.time}
                </p>
                <p className="text-gray-600">{transaction.billType}</p>
              </li>
            ))} */}
            <li>
              {lastPayment?.code}
            </li>
            <li>
              {lastPayment?.time}
            </li>
          </ul>
        ) : (
          <p className="text-gray-600">No recent transactions found.</p>
        )}
      </div>

      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-left"
      >
        <h3 className="text-2xl font-bold mb-4">Spending Trends</h3>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="zoom-in"
      >
        <h3 className="text-2xl font-bold mb-4">Upcoming Bills</h3>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6" data-aos="flip-up">
        <h3 className="text-2xl font-bold mb-4">Financial Insights</h3>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
};

export default Dashboard;
