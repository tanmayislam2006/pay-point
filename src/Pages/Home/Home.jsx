import React, { use, useEffect } from "react";
import Navbar from "../../Components/NavBar/Navbar";
import Hero from "../../Components/Hero/Hero";
import { Link, Links, NavLink } from "react-router";
import Logo from "../../assets/logo.png";
import Sologan from "../../Components/Sologan/Sologan";
import PaymentGateWay from "../../Components/PaymentGateWay/PaymentGateWay";
import StayConnect from "../../Components/StayConnect/StayConnect";
import MarchentBanner from "../../assets/marchent.png";
import "aos/dist/aos.css";
import Aos from "aos";
import { PayContext } from "../../Context/PayContext";
import Counter from "../../Components/Counter/Counter";
const Home = () => {
  const { user, logoutUser, balance } = use(PayContext);
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
    });
  }, []);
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
    <div>
      <header>
        <section>
          {/* Navbar */}
          <nav className="navbar justify-between items-center bg-[#DCD7C9] max-w-7xl mx-auto">
            <Link to="/" className="flex items-center">
              <div className="w-16 rounded-full">
                <img alt="payPoint" src={Logo} className="" />
              </div>
              <p className="font-bold text-xl">Pay Point</p>
            </Link>
            <div>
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
                      src={
                        user?.photoURL ||
                        "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
                      }
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-64 p-4 shadow space-y-4"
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
          <Hero></Hero>
        </section>
      </header>
      <main className="">
        <section data-aos="fade-up" className="my-20">
          <Sologan></Sologan>
        </section>
        <section data-aos="fade-up" className="my-20">
          <PaymentGateWay></PaymentGateWay>
        </section>
        <section data-aos="fade-up" className="my-20">
          <StayConnect></StayConnect>
        </section>
        {/* Join as a Merchant Section */}
        <section
          data-aos="fade-up"
          className="my-20 rounded-lg bg-gray-100 py-32 bg-cover bg-center"
          style={{
            backgroundImage: `url(${MarchentBanner})`,
          }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Join as a Merchant
            </h2>
            <p className="text-white max-w-sm md:max-w-xl mx-auto mb-8">
              Become a part of our platform and start collecting payments from
              your customers seamlessly. Sign up today and enjoy the benefits of
              secure and fast transactions.
            </p>
            <button className="bg-primary text-white px-4 py-2 rounded-lg cursor-pointer">
              Join Now
            </button>
          </div>
        </section>
        <section data-aos="fade-up" className="my-10">
          <Counter />
        </section>
      </main>
    </div>
  );
};

export default Home;
