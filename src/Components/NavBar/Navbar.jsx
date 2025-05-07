import React, { use } from "react";
import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo.png";
import { PayContext } from "../../Context/PayContext";
import Loader from "../Loader/Loader";
const Navbar = () => {
  const { user, logoutUser,balance } = use(PayContext);
  const link = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "font-bold text-primary underline" : "text-gray-600"
          }
          to={"/"}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "font-bold text-primary underline" : "text-gray-600"
          }
          to={"/mybill"}
        >
          My Bill
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "font-bold text-primary underline" : "text-gray-600"
          }
          to={"/myprofile"}
        >
          My Profile
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-primary underline" : "text-gray-600"
              }
              to={"/transiction"}
            >
              Transiction
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-primary underline" : "text-gray-600"
              }
              to={"/dashboard"}
            >
              Dashboard
            </NavLink>
          </li>
        </>
      )}
    </>
  );
  const linkForPopUp = (
    <>
      {" "}
      <li className="font-bold text-xl">Balance : ৳{balance}</li>
      <li>{user?.email}</li>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/mybill">Bill Page</Link>
      </li>
      <li>
        <Link to="/myprofile">My Profile</Link>
      </li>
      <li>
        <Link to="/transiction">Transiction</Link>
      </li>
      <li>
        <Link to="/dashboard">DashBoard</Link>
      </li>
      {user && (
        <li>
          <button className="btn" onClick={logoutUser}>
            Log out
          </button>
        </li>
      )}
    </>
  );
  return (
    <nav className="navbar justify-between  bg-base-100 max-w-7xl mx-auto sticky top-0 z-10 shadow-sm">
      <Link to="/" className="flex items-center">
        <div className="w-16 rounded-full">
          <img alt="payPoint" src={Logo} className="" />
        </div>
        <p className="font-bold text-xl">Pay Point</p>
      </Link>
      <div className="">
        <ul className="hidden md:flex gap-6">{link}</ul>
      </div>
      {user ? (
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="USER PHOTO"
                src={user?.photoURL || "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-64 p-2 shadow space-y-4"
          >
            {linkForPopUp}
          </ul>
        </div>
      ) : (
        <div className="">
          <Link
            className="bg-primary px-4 py-2 rounded-xl text-white font-bold"
            to="/login"
          >
            Log In
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
