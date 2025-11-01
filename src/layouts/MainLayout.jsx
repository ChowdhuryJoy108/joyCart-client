import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/shared/Navbar/Nabvar";
import Footer from "../components/shared/Footer/Footer";

const MainLayout = () => {
  const location = useLocation();
  const noHeaderFooter =
    location.pathname === "/signin" || location.pathname === "/signup";
  return (
    <div>
      {noHeaderFooter || <Navbar />}
      <div className="min-h-screen">
        <Outlet />
      </div>
      {noHeaderFooter || <Footer />}
    </div>
  );
};

export default MainLayout;
