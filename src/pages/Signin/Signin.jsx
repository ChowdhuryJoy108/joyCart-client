import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useAuth from "../../hooks/useAuth";

const Signin = () => {
  const { setAuthLoading, setUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const axiosPublic = useAxiosPublic();

  const onSubmit = async (data) => {
    const logCreadentials = {
      ...data,
    };
    try {
      setAuthLoading(true);
      const res = await axiosPublic.post("/api/auth/signin", logCreadentials);
      console.log(res.data);
      setUser(res.data?.user);
      // await fetchUser();
      navigate("/");
    } catch (error) {
      console.error("Sign in Error :", error);
    } finally {
      setAuthLoading(false);
    }
  };
  return (
    <>
      <div className="max-w-2xl mx-auto hero bg-base-200 min-h-screen">
        <div className="hero-content w-full flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold">Login now!</h1>
          </div>
          <div className="card bg-base-100 w-full shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input w-full"
                    placeholder="Enter your email"
                    {...register("email", { required: true })}
                  />
                  {errors.email?.type === "required" && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input w-full"
                    placeholder="Enter your password"
                    {...register("password", { required: true })}
                  />
                  {errors.password?.type === "required" && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}
                  {/* <div>
                <a className="link link-hover">Forgot password?</a>
              </div> */}
                  <input
                    className="btn btn-outlined"
                    type="submit"
                    value="Login Now"
                  />
                </fieldset>
              </form>
              <p>
                New to this website? Create an account by Click here{" "}
                <Link className="font-bold" to={"/signup"}>
                  Register now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signin;
