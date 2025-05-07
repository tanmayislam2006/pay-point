import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";
import Home from "../Pages/Home/Home";
import BillPage from "../Pages/BillPage/BillPage";
import Loader from "../Components/Loader/Loader";
import BillDetailsPage from "../Components/BillDetailsPage/BillDetailsPage";
import PrivateRouter from "./PrivateRouter";
import Login from "../Layout/Login";
import Register from "../Layout/Register";
import Transiction from "../Pages/Transiction/Transiction";
import Profile from "../Components/Profile/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut />,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/mybill",
        element: (
          <PrivateRouter>
            <BillPage></BillPage>
          </PrivateRouter>
        ),
        loader: () =>
          new Promise((resolve) => {
            setTimeout(() => {
              fetch("/billdata.json")
                .then((res) => res.json())
                .then(resolve)
                .catch((err) => console.log(err));
            }, 100);
          }),
        hydrateFallbackElement: <Loader></Loader>,
      },
      {
        path: "/myprofile",
        element: (
          <PrivateRouter>
            <Profile/>
          </PrivateRouter>
        ),
        
      },
      {
        path: "/transiction",
        element: (
          <PrivateRouter>
           <Transiction/>
          </PrivateRouter>
        ),
        loader: () =>
          new Promise((resolve) => {
            setTimeout(() => {
              fetch("/billdata.json")
                .then((res) => res.json())
                .then(resolve)
                .catch((err) => console.log(err));
            }, 100);
          }),
        hydrateFallbackElement: <Loader></Loader>,
      },
      {
        path: "/dashboard",
        element: (
          <PrivateRouter>
            <h1>Dashboard is available</h1>
          </PrivateRouter>
        ),
      },
      {
        path: "/billpage/:id",
        element: (
          <PrivateRouter>
            <BillDetailsPage></BillDetailsPage>
          </PrivateRouter>
        ),
        loader: () =>
          new Promise((resolve) => {
            setTimeout(() => {
              fetch("/billdata.json")
                .then((res) => res.json())
                .then(resolve)
                .catch((err) => console.log(err));
            }, 100);
          }),
        hydrateFallbackElement: <Loader></Loader>,
      },
    ],
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

export default router;
