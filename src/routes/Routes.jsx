import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Product from "../pages/Product/Product";
import Signup from "../pages/Signup/Signup";
import Signin from "../pages/Signin/Signin";
import BeASeller from "../components/BeASeller/BeASeller";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminHome from "../pages/dashboard/admin/AdminHome/AdminHome";
import SellerHome from "../pages/dashboard/seller/SellerHome/SellerHome";
import ManageApplication from "../pages/dashboard/admin/ManageApplications/ManageApplications";
import { CreateStore } from "../pages/dashboard/seller/CreateStore/CreateStore";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "signin",
        element: <Signin />,
      },
      {
        path: "product",
        element: <Product />,
      },
      {
        path: "be-a-seller",
        element: <BeASeller />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      //admin routes
      {
        path: "/dashboard/adminHome",
        element: <AdminHome />,
      },
      {
        path: "/dashboard/manageApplications",
        element: <ManageApplication />,
      },

      //seller routes

      {
        path: "/dashboard/sellerHome",
        element: <SellerHome />,
      },
      {
        path: "/dashboard/createStore",
        element: <CreateStore />,
      },
    ],
  },
]);

export default router;

