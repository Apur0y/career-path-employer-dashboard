import { FaClipboardList, FaUserTie } from "react-icons/fa";
import { IoDocumentAttachOutline } from "react-icons/io5";
import { PiOfficeChairFill } from "react-icons/pi";
import { useGetStatisticsEmployeeDashboardQuery } from "../../../redux/features/job/jobSlice";

export default function Statistics() {
  const {data:staticsData}=useGetStatisticsEmployeeDashboardQuery({})


  const data = [
    {
      label: "Live Job",
      value: staticsData?.data?.totalLiveJobs,
      delta: "+12%",
      image: <PiOfficeChairFill className="size-10 text-green-600" />,
    },
    {
      label: "Total Applications Received",
      value: staticsData?.data?.totalApplicationReceived,
      delta: "+8%",
      image: <IoDocumentAttachOutline className="size-10 text-green-600" />,
    },
    {
      label: "Total Job Posts",
      value: staticsData?.data?.totalJobPosts,
      delta: "+15%",
      image: <FaClipboardList className="size-10 text-green-600" />,
    },
    {
      label: "Active Interviews",
      value: staticsData?.data?.activeInterview,
      delta: "+3%",
      image: <FaUserTie className="size-10 text-green-600" />,
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-4">
      {data.map((item, i) => (
        <div
          key={i}
          className="bg-white  py-6 px-4 rounded-xl shadow flex justify-between gap-3 flex-col "
        >
          <div className="flex  justify-between mr-3 gap-2">
            <span className="text-xl xl:text-[42px] font-bold text-zinc-800">
              {item.value}
            </span>
            <p className="size-6">{item.image}</p>
          </div>

          <div className="flex px- justify-between  gap-3">
            <span className="text-sm text-zinc-500">{item.label}</span>
            <span className="text-green-600  font-medium">{item.delta}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
