import { Outlet, useLocation, useNavigation } from "react-router";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Loader from "../Components/Loader/Loader";

const MainLayOut = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const navigation = useNavigation();

  return (
    <div className="max-w-7xl mx-auto">
      {!isHomePage && <Navbar />}
      {navigation.state === "loading" && <Loader />}
      <div className="min-h-[calc(100vh-200px)]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayOut;
