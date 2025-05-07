import React, { use } from "react";
import { PayContext } from "../Context/PayContext";
import Loader from "../Components/Loader/Loader";
import { Navigate, useLocation } from "react-router";

const PrivateRouter = ({ children }) => {
  const location = useLocation();
  const { user, loading } = use(PayContext);
  if (loading) {
    return <Loader />;
  }
  if (!user) {
    return <Navigate state={location?.pathname} to="/login"></Navigate>;
  }

  return children;
};

export default PrivateRouter;
