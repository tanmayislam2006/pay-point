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
import "aos/dist/aos.css"; // Import AOS styles

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { user, balance, paid } = useContext(PayContext);

  // Initialize AOS
  useEffect(() => {
    Aos.init({
      duration: 1000, // Animation duration in milliseconds
      once: false, // Whether animation should happen only once
    });
  }, []);

  // Prepare data for the chart
  const spendingData = [
    { month: "January", amount: 500 },
    { month: "February", amount: 300 },
    { month: "March", amount: 700 },
    { month: "April", amount: 400 },
  ];

  const chartData = {
    labels: spendingData.map((data) => data.month),
    datasets: [
      {
        label: "Monthly Expenses (৳)",
        data: spendingData.map((data) => data.amount),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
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

      {/* User Overview */}
      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-up"
      >
        <h3 className="text-2xl font-bold mb-4">
          Welcome, {user?.displayName || "User"}!
        </h3>
        <p className="text-gray-600">Email: {user?.email || "example@email.com"}</p>
        <p className="text-gray-600">Current Balance: ৳{balance.toLocaleString()}</p>
      </div>

      {/* Recent Transactions */}
      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-right"
      >
        <h3 className="text-2xl font-bold mb-4">Recent Transactions</h3>
        {paid.length > 0 ? (
          <ul>
            {paid.slice(0, 5).map((transaction, index) => (
              <li key={index} className="mb-2">
                <p className="text-gray-800 font-bold">
                  {transaction.date} - ৳{transaction.amount}
                </p>
                <p className="text-gray-600">{transaction.billType}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No recent transactions found.</p>
        )}
      </div>

      {/* Spending Trends Chart */}
      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="fade-left"
      >
        <h3 className="text-2xl font-bold mb-4">Spending Trends</h3>
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* Upcoming Bills */}
      <div
        className="bg-white shadow-lg rounded-lg p-6 mb-6"
        data-aos="zoom-in"
      >
        <h3 className="text-2xl font-bold mb-4">Upcoming Bills</h3>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>

      {/* Financial Insights */}
      <div
        className="bg-white shadow-lg rounded-lg p-6"
        data-aos="flip-up"
      >
        <h3 className="text-2xl font-bold mb-4">Financial Insights</h3>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
};

export default Dashboard;