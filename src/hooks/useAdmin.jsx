import { useEffect } from "react";
import { useState } from "react";
import useAxiosSecure from "./useAxiosSecure";

const useAdmin = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const axiosSecure = useAxiosSecure();

  useEffect(() => {
   async function checkAdmin() {
      try {
        
        const { data } = await axiosSecure.get("/api/user/admin");
        console.log(data?.admin)
        setIsAdmin(data?.admin);
      } catch (error) {
        console.error("Admin check failed : ", error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }

    checkAdmin();
  }, [axiosSecure]);

  return [isAdmin, loading];
};

export default useAdmin;
