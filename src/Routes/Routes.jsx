import { createBrowserRouter } from "react-router";

import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Appcards from "../Pages/Appcards";
import ErrorPage from "../Pages/ErrorPage";
import Apps from "../Pages/Apps";

import Installation from "../Pages/Installation";

import Products from "../Pages/Products";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        index: true,
        Component: Home,
        loader: () => fetch("/cards.json"),
      },
   
      {
        path: '/products',
        element: <Products/>,
         loader: () => fetch("/cards.json"),
      },
      {
        path: '/installation',
        element:<Installation/>,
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
