import React, { useContext } from "react";
import { PayContext } from "../../Context/PayContext";
import { Link } from "react-router";

const Profile = () => {
  const { user,logoutUser } = useContext(PayContext);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-sm w-full">
        {/* Profile Picture */}
        <div className="flex justify-center mb-4">
          <img
            src={
              user?.photoURL ||
              "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
            }
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-primary"
          />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {user?.displayName || "John Doe"}
          </h2>
          <p className="text-gray-600 mb-4">
            {user?.email || "example@email.com"}
          </p>
        </div>

        <div className="flex justify-center space-x-4">
          <Link to='/update' className="cursor-pointer bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition duration-300">
            Edit Profile
          </Link>
          <button onClick={logoutUser} className="cursor-pointer bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
