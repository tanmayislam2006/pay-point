import React, { use } from "react";
import { Link, NavLink } from "react-router";
import Logo from '../../assets/logo.png'
import { PayContext } from "../../Context/PayContext";

const Navbar = () => {
  const {user,logoutUser}=use(PayContext)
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
      {user && <>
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
      </>}
    </>
  );
 const linkForPopUp = (
    <>
      <li><Link to='/' >Home</Link></li>
      <li><Link to='/' >Home</Link></li>
      <li><Link to='/' >Home</Link></li>
      <li><Link to='/' >Home</Link></li>
      <li><Link to='/' >Home</Link></li>
      {user && <li>
  <button className="px-4 py-2 rounded-lg font-bold text-white" onClick={logoutUser}>Log out</button>
  </li>}
    </>
  );
  return (
    <nav className="navbar justify-between  bg-base-100 max-w-7xl mx-auto sticky top-0 z-10 shadow-sm">
            <Link to='/' className="flex items-center">
            <div className="w-16 rounded-full">
                  <img
                    alt="payPoint"
                    src={Logo}
                    className=""
                  />
                </div>
              <p  className="font-bold text-xl">Pay Point</p>
            </Link>
      <div className="">
        <ul className="hidden md:flex gap-6">{link}</ul>
      </div>
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle avatar"
        >
          <div className="w-10 rounded-full">
            <img
              alt="Tailwind CSS Navbar component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            />
          </div>
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3  *:px-5 *:my-3 w-64 *:hover:underline *:hover:font-bold  p-2 shadow"
        >
          {linkForPopUp}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
