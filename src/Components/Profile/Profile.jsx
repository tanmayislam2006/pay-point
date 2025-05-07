import React, { useContext } from "react";
import { PayContext } from "../../Context/PayContext";

const Profile = () => {
  const { user } = useContext(PayContext);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-sm w-full">
        {/* Profile Picture */}
        <div className="flex justify-center mb-4">
          <img
            src={
              user?.photoURL ||
              "https://i.ibb.co.com/60wvXZTV/images-q-tbn-ANd9-Gc-QIBCIShwg-Hcpdg-vp-Ef-Hu5-NZ-Ct-Rxg-5-Huxw-s.png"
            }
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-primary"
          />
        </div>

        {/* User Details */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {user?.displayName || "John Doe"}
          </h2>
          <p className="text-gray-600 mb-4">
            {user?.email || "example@email.com"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition duration-300">
            Edit Profile
          </button>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
