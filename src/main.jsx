import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import router from "./Router/Router.jsx";
import PayContextProvider from "./Context/PayContextProvider.jsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PayContextProvider>
      <RouterProvider router={router} />
    </PayContextProvider>
    <ToastContainer />
  </StrictMode>
);
