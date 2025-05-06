import { Outlet, useLocation } from "react-router";
import Hero from "../Components/Hero/Hero";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

const MainLayOut = () => {
const location =useLocation()
const isHomePage=location.pathname === '/'
  return (
    <div className="max-w-7xl mx-auto">
      {!isHomePage && <Navbar></Navbar>}
      <div className="h-min-[calc(100vh-200px)]">
        <Outlet>

        </Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainLayOut;
