import axios from "axios";


const axiosSecure = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

const useAxiosSecure = () => {

  axiosSecure.interceptors.request.use(
    function (config) {
      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  axiosSecure.interceptors.response.use(
    function (response) {
      return response;
    },
    async (error) => {
     
      return Promise.reject(error);
    }
  );

  return axiosSecure;
};

export default useAxiosSecure;
