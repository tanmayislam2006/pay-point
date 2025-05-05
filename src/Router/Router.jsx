import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayOut />,
        children: [
            {
                index: true,
                element: <MainLayOut />
            },
            {path:'/mybill',element:<MainLayOut></MainLayOut>},
            {path:'/about',element:<MainLayOut></MainLayOut>}
        ]
    }
]);

export default router;