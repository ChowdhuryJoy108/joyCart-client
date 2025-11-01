import { useForm } from "react-hook-form";
import useAxiosSecure from "../../hooks/useAxiosSecure.jsx";
import useAuth from "../../hooks/useAuth";

const BeASeller = () => {
  const axiosSecure = useAxiosSecure()
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
    },
  });

  const onSubmit = async (data) => {
    console.log(data, user);

    const formData = new FormData();
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("phoneNumber", data.phone);
    formData.append("bankAccountNumber", data.accountNo);
    formData.append("branchName", data.branchName);
    formData.append("presentAddress", data.presentAddress);
    formData.append("permanentAddress", data.permanentAddress);
    formData.append("postalCode", data.postalCode);

    // append file (data.profilePhoto[0] because it's an array)
    if (data.profilePhoto && data.profilePhoto[0]) {
      formData.append("profilePhoto", data.profilePhoto[0]);
    }
    try {

      const res = await axiosSecure.post("/api/applications", formData)

      console.log(res?.data?.message, res?.data?.application)


    } catch (error) {
      console.error("Application Failed!", error)
    }
  };
  return (
    <div>
      <div className="max-w-2xl mx-auto hero bg-base-200 min-h-screen">
        <div className="hero-content w-full flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold">Apply for Seller!</h1>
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
                    readOnly
                    {...register("firstName", { required: true })}
                  />

                  <label className="label">Last Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your last name"
                    readOnly
                    {...register("lastName", { required: true })}
                  />

                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input w-full"
                    placeholder="Enter your email"
                    readOnly
                    {...register("email", { required: true })}
                  />

                  <label className="label">Phone Number</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your Phone no."
                    {...register("phone", { required: true })}
                  />
                  {errors.phone && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}
                  <label className="label">Profile Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="file-input file-input-bordered w-full"
                    {...register("profilePhoto")}
                  />
                  {/* {errors.profilePhoto && (
                    <span className="text-red-600">
                      Profile photo is required!
                    </span>
                  )} */}
                  <label className="label">Bank Account Number</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your account no."
                    {...register("accountNo", { required: true })}
                  />
                  {errors.accountNo && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}

                  <label className="label">Branch Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your branch name."
                    {...register("branchName", { required: true })}
                  />
                  {errors.branchName && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}

                  <label className="label">Present Address</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your Phone no."
                    {...register("presentAddress", { required: true })}
                  />
                  {errors.presentAddress && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}

                  <label className="label">Permanent Address</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your Phone no."
                    {...register("permanentAddress", { required: true })}
                  />
                  {errors.permanentAddress && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}
                  <label className="label">Postal Code</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your Phone no."
                    {...register("postalCode", { required: true })}
                  />
                  {errors.postalCode && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}

                  <input
                    className="btn btn-outlined"
                    type="submit"
                    value="Apply"
                  />
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeASeller;
