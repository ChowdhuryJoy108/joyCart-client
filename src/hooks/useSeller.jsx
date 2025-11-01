import { useEffect } from "react";
import { useState } from "react";
import useAxiosSecure from "./useAxiosSecure";

const useSeller = () => {
  const [isSeller, setIsSeller] = useState(false);
  const [sellerLoading, setSellerLoading] = useState(true);

  const axiosSecure = useAxiosSecure();

  useEffect(() => {
   async function checkSeller() {
      try {
        const { data } = await axiosSecure.get("/api/user/seller");
        console.log(data?.seller)
        setIsSeller(data?.seller);
      } catch (error) {
        console.error("Admin check failed : ", error);
        setSellerLoading(false);
      } finally {
        setSellerLoading(false);
      }
    }

    checkSeller();
  }, [axiosSecure]);

  return [isSeller, sellerLoading];
};

export default useSeller;
