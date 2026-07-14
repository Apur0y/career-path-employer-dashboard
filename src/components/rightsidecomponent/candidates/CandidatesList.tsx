/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CgArrowsV } from "react-icons/cg";
import { Link } from "react-router-dom";
import { useGetAllMyCandidatesQuery } from "../../../redux/features/candidate/candidateSlice";
import Pagination from "../jobmanagement/Pagination";
import { useEffect, useState } from "react";
const BillingStatusBadge = ({ status }: { status: string }) => {
  const isPaid = status === "SELECTED";
  const isRejected = status === "REJECTED";  // Check for "REJECTED"

  // Define colors based on the status
  const bg = isPaid ? "bg-green-100" : isRejected ? "bg-red-100" : "bg-yellow-100";
  const text = isPaid ? "text-green-800" : isRejected ? "text-red-800" : "text-yellow-800";
  const border = isPaid ? "border-green-200" : isRejected ? "border-red-200" : "border-yellow-200";

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text} ${border} border`}
    >
      {status}
    </span>
  );
};

export default function CandidatesList() {

  const [currentPage, setCurrentPage] = useState(1);
  const [sortedData, setSortedData] = useState([]);
  const { data: candidates, isLoading, refetch } = useGetAllMyCandidatesQuery({});

  const handleOrder = (head: string) => {
    console.log("Order button clicked for:", head);
    // You'll need to implement sorting logic based on the actual data structure
  };



  const totalItems = candidates?.data?.length
  const totalPages = (candidates?.data.length / 10) + 1;
  const start = (currentPage - 1) * 10;
  const end = start + 10;


  useEffect(() => {
    setSortedData(candidates?.data.slice(start, end));
    refetch();
  }, [candidates?.data, currentPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    refetch()

  };

  if (isLoading) {
    return (
      <div className="mt-8 min-h-screen">
        <div className="py-4 border-gray-200 flex justify-between">
          <h2 className="text-lg md:text-[32px] font-semibold text-gray-900">
            Candidates List
          </h2>
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 min-h-screen">
      <div className="py-4 border-gray-200 flex justify-between">
        <h2 className="text-lg md:text-[32px] font-semibold text-gray-900">
          Candidates List
        </h2>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="w-full min-w-[1200px]">
          <thead className="bg-primary">
            <tr>
              {[
                "Apply Date",
                "Candidate Name",
                "Phone Number",
                "Email Address",
                "Job Title",
                "Company",
                "Status",
                "Action",
              ].map((header) => (
                <th
                  key={header}
                  className="font-normal py-3 text-left text-base lg:text-xl text-white"
                >
                  <div
                    className={`flex ${header === "Apply Date" ? "ml-3" : ""} text-sm lg:text-lg`}
                  >
                    {header}
                    {!["Apply Date", "Action"].includes(header) && (
                      <CgArrowsV
                        onClick={() => handleOrder(header)}
                        className="my-auto ml-1 cursor-pointer hover:bg-green-600 rounded-2xl"
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {sortedData?.map((entry: any) => (
              <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm md:text-[16px] text-info ml-3">
                  <div className="ml-3 text-xs md:text-[16px]">
                    {new Date(entry.appliedAt)
                      .toLocaleString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                        timeZone: "UTC",
                      })
                      .replace("", "")}
                  </div>
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  {entry.jobSeeker.fullName}
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  {entry.jobSeeker.phone || "N/A"}
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  {entry.jobSeeker.email}
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  {entry.job.title}
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  {entry.job.company.companyName}
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info">
                  <BillingStatusBadge status={entry.status} />
                </td>
                <td className="py-4 text-xs lg:text-[16px] text-info cursor-pointer underline hover:text-primary transition ">
                  <Link to={`/dashboard/candidates-list/${entry.id}`}>
                    View Profile
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={10}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
