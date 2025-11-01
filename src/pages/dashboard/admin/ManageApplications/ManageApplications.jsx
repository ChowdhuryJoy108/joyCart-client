import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
const ManageApplication = () => {
  const axiosSecure = useAxiosSecure();

  const { refetch, data: applications = [] } = useQuery({
    queryKey: ["/api/applications"],
    queryFn: async () => {
      const { data } = await axiosSecure.get("/api/applications");
      console.log(data?.applications);
      return data?.applications;
    },
  });

  const handleApproveApplications = (applicationsID) => {
    console.log(applicationsID);
    try {
      const res = axiosSecure.post(
        `/api/applications/approve/${applicationsID}`
      );
      console.log(res.data);
      refetch();
    } catch (error) {
      console.error("Approve failed : ", error);
    }
  };
  return (
    <>
      <div>
        <h1>
          {applications.length
            ? `This is manage applications : ${applications.length}`
            : "No available Applications."}
        </h1>
        <div>
          <div className="w-full p-2 md:p-4">
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="table  w-full min-w-full md:table-auto">
                <thead>
                  <tr>
                    <th>Serial No.</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Permanent Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((application, index) => (
                    <tr key={application._id}>
                      <th>{index + 1}</th>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar">
                            <div className="mask mask-squircle h-10 w-10">
                              <img
                                src={application.profilePhoto}
                                alt="profile"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold">
                              {application.firstName +
                                " " +
                                application.lastName}
                            </span>
                            <span className="text-xs opacity-50">
                              {application.presentAddress}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs md:text-sm">
                        {application.email}
                      </td>
                      <td className="text-xs md:text-sm">
                        {application.phoneNumber}
                      </td>
                      <td className="text-xs md:text-sm">
                        {application.permanentAddress}
                      </td>

                      <td className="flex flex-col md:flex-row gap-1">
                        <button className="btn btn-ghost">Details</button>
                        <button
                          onClick={() =>
                            handleApproveApplications(application._id)
                          }
                          className="btn btn-ghost"
                        >
                          Approve
                        </button>
                        <button className="btn btn-ghost">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageApplication;
