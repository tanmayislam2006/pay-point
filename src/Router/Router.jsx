import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";
import Home from "../Pages/Home/Home";
import BillPage from "../Pages/BillPage/BillPage";
import Loader from "../Components/Loader/Loader";
import BillDetailsPage from "../Components/BillDetailsPage/BillDetailsPage";
import PrivateRouter from "./PrivateRouter";
import Login from "../Layout/Login";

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
        element: <BillPage></BillPage>,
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
      { path: "/about", element: <h1>This is about</h1> },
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
    element: <h1>This is registar</h1>,
  },
]);

export default router;
