import { createBrowserRouter } from "react-router";

import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Appcards from "../Pages/Appcards";
import ErrorPage from "../Pages/ErrorPage";
import Apps from "../Pages/Apps";

import Installation from "../Pages/Installation";

import Products from "../Pages/Products";
import ProductDetails from "../Pages/Components/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        // path: "/",
        // Component: Home,
      },
      {
        index: true,
        Component: Home,
     
      },
   
      {
        path: '/products',
        element: <Products/>,
       
      },
      {
        path: '/installation',
        element:<Installation/>,
      },
      {
        path: '/product/:title',
 element:<ProductDetails/>,       
      },
      {
        path: "/appcards",
        element: <Appcards />,
      },
      {
        path: "app",
        Component: Apps,
      },
    ],
  },
]);
export default router;
