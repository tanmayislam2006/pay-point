import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const link = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive
            ? "font-bold text-primary underline"
            : "text-gray-600"
        }
        to={"/"}
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive
            ? "font-bold text-primary underline"
            : "text-gray-600"
        }
        to={"/mybill"}
      >
        My Bill
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive
            ? "font-bold text-primary underline"
            : "text-gray-600"
        }
        to={"/about"}
      >
        About
      </NavLink>
    </>
  );
  return (
    <div className="navbar justify-between  bg-base-100 max-w-7xl mx-auto sticky top-0 z-10 shadow-sm">
      <div className="">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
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
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
{link}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
