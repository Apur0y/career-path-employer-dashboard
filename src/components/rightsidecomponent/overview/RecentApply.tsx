import { Link } from "react-router-dom";
import { useGetRecentAppliedCandidatesQuery } from "../../../redux/features/job/jobSlice";

// components/RecentApplyCard.tsx

export default function RecentApplyCard() {
  const { data, isLoading, isError, error } =
    useGetRecentAppliedCandidatesQuery();
console.log(data?.data)
  if (isLoading) {
    return <div>Loading recent candidates...</div>;
  }

  if (isError) {
    return <div>Error loading candidates: {error.toString()}</div>;
  }
  return (
    <div className="max-w-[375px] w-full bg-white rounded-lg shadow p-5 h-full">
      <h2 className="text-xl font-semibold mb-4">Recent Apply</h2>
      <hr className="mb-4 border-gray-300" />
      {data?.data.map((applicant, index) => (
        <div
          key={index}
          className="flex justify-between items-center mb-4 last:mb-0"
        >
          <div>
            <p className="font-medium text-gray-900">
              {applicant.jobSeeker.fullName}
            </p>
            <p className="text-gray-500 text-sm">{applicant.jobSeeker.email}</p>
          </div>

          {/* to do Apu-Roy  */}
          <Link to={`/dashboard/candidates-list/${applicant.id}`}>
          <button className="text-green-500 font-semibold hover:underline cursor-pointer">
            View
          </button>
          </Link>
       
        </div>
      ))}
    </div>
  );
}
