import { NavLink, Outlet } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";
import useSeller from "../hooks/useSeller";

const DashboardLayout = () => {
  const [isAdmin, loading] = useAdmin();
  const [isSeller] = useSeller();

  if (loading) return <p>Loading...</p>;

  const adminLinks = (
    <>
      <li className="list-none px-2 py-2 bg-amber-200 rounded-xl my-2">
        <NavLink to={"/dashboard/adminHome"}>Admin Home</NavLink>
      </li>
      <li className="list-none px-2 py-2 bg-amber-200 rounded-xl my-2">
        <NavLink to={"/dashboard/manageApplications"}>Manage Applications</NavLink>
      </li>
      <li className="list-none px-2 py-2 bg-amber-200 rounded-xl my-2">
        <NavLink to={"/dashboard/sellers"}>Registed Sellers</NavLink>
      </li>
      <li className="list-none px-2 py-2 bg-amber-200 rounded-xl my-2">
        <NavLink to={"/dashboard/stores"}>Registed stores</NavLink>
      </li>
    </>
  );

  const sellerLinks = (
    <>
      <li className="list-none">
        <NavLink to={"/dashboard/sellerHome"}>Seller Home</NavLink>
      </li>
      <li className="list-none">
        <NavLink to={"/dashboard/products"}>All Product</NavLink>
      </li>
      <li className="list-none">
        <NavLink to={"/dashboard/orders"}>Orders</NavLink>
      </li>
      <li className="list-none">
        <NavLink to={"/dashboard/payments"}>Payments Status</NavLink>
      </li>
      <div className="divider"></div>
      <li className="list-none">
        <NavLink to={"/dashboard/addProduct"}>Add Product</NavLink>
      </li>
      <li className="list-none">
        <NavLink to={"/dashboard/createStore"}>Create Store</NavLink>
      </li>
    
      <li className="list-none">
        <NavLink to={"/dashboard/manageStore"}>Manage Store</NavLink>
      </li>
      
    </>
  );

  const userLinks = (
    <li className="list-none">
      <NavLink to={"/dashboard/userHome"}>User Home</NavLink>
    </li>
  );
  return (
    <div className="max-w-7xl mx-auto flex gap-4">
      <div className="bg-amber-500 min-h-screen min-w-[300px] p-4">
        <h1 className="my-4 text-2xl">Dashboard</h1>
        <div>
          {isAdmin && adminLinks }
          {isSeller && sellerLinks }
          {
            (!isAdmin && !isSeller) ? userLinks : ""
          }
        </div>
      </div>
      <div className="mt-8 w-7xl">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
