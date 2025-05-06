import { Outlet, useLocation } from "react-router";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

const MainLayOut = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="max-w-7xl mx-auto">
      {!isHomePage && <Navbar />}
      <div className="min-h-[calc(100vh-200px)]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayOut;
