import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export const CreateStore = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure();

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axiosSecure.get("/api/categories");
      return res.data;
    },
  });

  const createStoreMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axiosSecure.post("/api/store", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    onSuccess: (data) => {
      console.log("Store created:", data);
      alert("Store created Successfully");
      reset();
      navigate("/dashboard/sellerHome")
    },

    onError: (error) => {
      console.error(error);
      alert("Error creating storee");
    },
  });

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("email", user?.email);
    if (data.categories && data.categories.length > 0) {
      data.categories.forEach((catId) => formData.append("categories", catId));
    }
    if (data.logo?.[0]) {
      formData.append("logo", data.logo[0]);
    }
    if (data?.coverImg?.length) {
      formData.append("coverImg", data.coverImg[0]);
    }
    formData.append(
      "address",
      JSON.stringify({
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        postalCode: data.postalCode,
      })
    );

   for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

    createStoreMutation.mutate(formData);
  };

  return (
    <div className="w-full">
      <div className="w-full hero bg-base-200 min-h-screen">
        <div className="hero-content w-full flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold">Create Store</h1>
          </div>
          <div className="card bg-base-100 w-full shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)} action="">
                <fieldset className="fieldset">
                  <label className="label">Store Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your store name"
                    {...register("name", { required: true })}
                  />
                  {errors.name && (
                    <span className="text-red-600">
                      This field is required!
                    </span>
                  )}

                  <label className="label">Store Description</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter your store description"
                    {...register("description")}
                  />

                  <label className="label">Store Logo </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="file-input file-input-bordered w-full"
                    {...register("logo", { required: true })}
                  />
                  {errors.logo && (
                    <span className="text-red-600">
                      Store profile is required!
                    </span>
                  )}
                  <label className="label">Store Cover Image </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="file-input file-input-bordered w-full"
                    {...register("coverImg")}
                  />

                  <label className="label">Select Categories</label>
                  <div className="dropdown w-full">
                    <label tabIndex={0} className="btn w-full justify-between">
                      Choose Categories
                      <svg
                        className="h-5 w-5 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </label>
                    <ul
                      tabIndex={0}
                      className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-64 max-h-60 overflow-y-auto"
                    >
                      {categories.map((category) => (
                        <li key={category._id}>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              value={category._id}
                              {...register("categories", { required: true })}
                              className="checkbox checkbox-sm"
                            />
                            {category.name}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {errors.categories && (
                    <span className="text-red-600">
                      Please select at least one category!
                    </span>
                  )}
                  {/* Address */}
                  <label className="label">Street</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Street"
                    {...register("street")}
                  />

                  <label className="label">City</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="City"
                    {...register("city")}
                  />

                  <label className="label">State</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="State"
                    {...register("state")}
                  />

                  <label className="label">Country</label>
                  <input
                    type="text"
                    className="input w-full"
                    defaultValue="Bangladesh"
                    {...register("country")}
                  />
                  <label className="label">Postal Code</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Postal Code"
                    {...register("postalCode")}
                  />

                  <input
                    className="btn btn-outlined"
                    type="submit"
                    value="Create Store"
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
