import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import useAxiosSecure from "../hooks/useAxiosSecure";

const AuthProvider = ({ children }) => {
  const axiosSecure = useAxiosSecure();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); // true by default (initial loading)

  // const fetchUser = async () => {
  //   try {
  //     setAuthLoading(true);
  //     const { data } = await axiosSecure.get("/api/auth/me");
  //     console.log(data)
  //     setUser(data);
  //   } catch (err) {
  //       if (err.response?.status === 401) {
  //       console.log("User not logged in");
  //     } else {
  //       console.error("Fetch user error", err);
  //     }
  //     setUser(null);
  //   } finally {
  //     setAuthLoading(false);
  //   }
  // };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setAuthLoading(true);
        const { data } = await axiosSecure.get("/api/auth/me");
        console.log(data);
        setUser(data);
      } catch (err) {
        if (err.response?.status === 401) {
          console.log("User not logged in");
        } else {
          console.error("Fetch user error", err);
        }
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    fetchUser();

  }, [axiosSecure]);

  const authInfo = {
    user,
    // fetchUser,
    setUser,
    authLoading,
    setAuthLoading,
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

