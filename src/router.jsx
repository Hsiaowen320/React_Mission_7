import { createHashRouter } from "react-router";
import FrontendLayout from "./layout/FrontendLayout";
import Products from "./views/front/Products";
import SingleProduct from "./views/front/SingleProduct";
import Cart from "./views/front/Cart";
import NotFound from "./views/front/NotFound";
import Home from "./views/front/Home";
import Checkout from "./views/front/Checkout";
import Login from "./views/Login";
import AdminLayout from "./layout/AdminLayout";
import AdminProducts from "./views/admin/AdminProducts";
import AdminOrders from "./views/admin/AdminOrders";
import ProtectRoute from "./components/ProtectRoute";

export const router = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <Login />,
      },            
    ],
  },
  {
    path:"admin",
    element: (
      <ProtectRoute>
        <AdminLayout />
      </ProtectRoute>
    ),
    children: [
      {
        path: "product",
        element: <AdminProducts />,
      },   
      {
        path: "order",
        element: <AdminOrders />,
      },                  
    ],    
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);