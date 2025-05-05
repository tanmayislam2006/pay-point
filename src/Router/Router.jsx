import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";
import Home from "../Pages/Home/Home";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayOut />,
        children: [
            {
                index: true,
                element:<Home></Home>
            },
            {path:'/mybill',element:<h1>this is my bill</h1>},
            {path:'/about',element:<h1>This is about</h1>}
        ]
    }
]);

export default router;