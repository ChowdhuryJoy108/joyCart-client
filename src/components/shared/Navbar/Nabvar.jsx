import { NavLink } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import { FaOpencart } from "react-icons/fa6";

function Navbar() {
  const { user, setUser } = useAuth();
  console.log(user);
  const axiosPublic = useAxiosPublic();

  const handleSignout = async () => {
    const res = await axiosPublic.post("/api/auth/signout");
    setUser(null);
    console.log(res.data);
  };

  const navLinks = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>

      <li>
        <NavLink  to={"/be-a-seller"}>Sell on JOYCART <FaOpencart  /></NavLink>
      </li>
      <li>
        <NavLink  to={"/dashboard"}> Dashboard </NavLink>
      </li>
      
    </>
  );
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">JOYCART</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navLinks}</ul>
        </div>
        <div className="navbar-end">
          <div>
            {user ? (
              <button onClick={handleSignout} className="btn btn-ghost">
                Sign out
              </button>
            ) : (
              <>
                {" "}
                <NavLink to={"/signin"}>
                  <button className="btn btn-ghost">Sign in</button>
                </NavLink>
                <NavLink to={"/signup"}>
                  <button className="btn btn-ghost">Sign up</button>
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
