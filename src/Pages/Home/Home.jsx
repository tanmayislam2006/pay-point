import React from "react";
import Navbar from "../../Components/NavBar/Navbar";
import Hero from "../../Components/Hero/Hero";
import { Link, NavLink } from "react-router";
import Logo from '../../assets/logo.png'
import Sologan from "../../Components/Sologan/Sologan";
import PaymentGateWay from "../../Components/PaymentGateWay/PaymentGateWay";

const Home = () => {
  const link = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive ? "font-bold text-primary underline" : "text-gray-600"
        }
        to={"/"}
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "font-bold text-primary underline" : "text-gray-600"
        }
        to={"/mybill"}
      >
        My Bill
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "font-bold text-primary underline" : "text-gray-600"
        }
        to={"/about"}
      >
        About
      </NavLink>
    </>
  );
  const linkForPopUp = (
    <>
      <Link to={"/"}>Home</Link>
      <Link to={"/"}>Home</Link>
      <Link to={"/"}>Home</Link>
      <Link to={"/"}>Home</Link>
    </>
  );
  return (
    <div>
      <header className="
">
        <section>
          {/* navbar  */}
          <nav className="navbar justify-between items-center bg-[#DCD7C9]  max-w-7xl mx-auto">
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
          <Hero></Hero>
        </section>
      </header>
      <main>
        <section className="my-10">
          <Sologan></Sologan>
        </section>
        <section className="my-10">
         <PaymentGateWay></PaymentGateWay>
        </section>
      </main>
    </div>
  );
};

export default Home;
