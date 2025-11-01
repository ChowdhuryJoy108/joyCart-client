import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useAuth from "../../hooks/useAuth";

const Signup = () => {
  // useAuth() is a custom hook where i did this ---> const auth = useContext(AuthContext)
  const { setAuthLoading, setUser } = useAuth();
  // used navigate to implement navigation functionality --- if user successfully register themself then, they will go to the home page 
  const navigate = useNavigate();

  // i have used 'react-hook-form' to handle form input so here i have imported some functions from react-hook-form's useForm() component
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // i have also created two axios instance for api operations, axiosPublic is one of them , i have named it axiosPublic because its public , in this case anyone can register to ous website as new user, no credentials needed, its not secured or private.

  const axiosPublic = useAxiosPublic();


  // this is the onSubmit  function form react-hook-form , beacuse i am going perform a post API operation here to register that is why i made this function async because it will take time, and at the same i don't want my website to wait for this operation to end. 
  const onSubmit = async (data) => {

    // at the time of registration, user will provide the profilePhoto coverPhotos , i want user to upload image files from their local machine and to handle files formData() is the best solution.
    
    const formData = new FormData();
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("password", data.password);

    if (data.profilePhoto && data.profilePhoto[0]) {
      formData.append("profilePhoto", data.profilePhoto[0]);
    }

    try {
      setAuthLoading(true);
      const res = await axiosPublic.post("/api/auth/signup", formData);
      
      setUser(res.data?.user);
      // await fetchUser()

      navigate("/");
    } catch (error) {
      console.error("Signing up failed!", error);
    } finally {
      setAuthLoading(false);
    }
  };
  return (
    <div className="max-w-2xl mx-auto hero bg-base-200 min-h-screen">
      <div className="hero-content w-full flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-3xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} action="">
              <fieldset className="fieldset">
                <label className="label">First Name</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter your first name"
                  {...register("firstName", { required: true })}
                />
                {errors.fisrtName && (
                  <span className="text-red-600">This field is required!</span>
                )}
                <label className="label">Last Name</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter your last name"
                  {...register("lastName", { required: true })}
                />
                {errors.lastName && (
                  <span className="text-red-600">This field is required!</span>
                )}
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input w-full"
                  placeholder="Enter your email"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <span className="text-red-600">This field is required!</span>
                )}

                <label className="label">Password</label>
                <input
                  type="password"
                  className="input w-full"
                  placeholder="Enter your password"
                  {...register("password", {
                    required: true,
                    minLength: 6,
                    maxLength: 20,
                    pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
                  })}
                />
                {errors.password?.type === "required" && (
                  <p className="text-red-600">Password is required!</p>
                )}
                {errors.password?.type === "minLength" && (
                  <p className="text-red-600">Password must be 6 characters.</p>
                )}
                {errors.password?.type === "maxLength" && (
                  <p className="text-red-600">
                    Password must be less than 20 characters.
                  </p>
                )}
                {errors.password?.type === "pattern" && (
                  <p className="text-red-600">
                    Password must have one Uppercase one lower case, one number
                    and one special character.
                  </p>
                )}
                {/* will control password visibility here */}
                {/* <div>
                <a className="link link-hover">Forgot password?</a>
              </div> */}
                <label className="label">Profile Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="file-input file-input-bordered w-full"
                  {...register("profilePhoto", { required: true })}
                />
                {errors.profilePhoto && (
                  <span className="text-red-600">
                    Profile photo is required!
                  </span>
                )}
                <input
                  className="btn btn-outlined"
                  type="submit"
                  value="Register Now"
                />

              </fieldset>
            </form>
            <p>
              Already have an account?
              <Link className="font-bold" to={"/signin"}>
                Login now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
