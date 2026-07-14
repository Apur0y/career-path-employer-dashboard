"use client";

import { CgArrowsV } from "react-icons/cg";
import { Link } from "react-router-dom";
import { useGetAllInterviewsQuery } from "../../../redux/features/candidate/candidateSlice";
import { useEffect, useState } from "react";
import Pagination from "../jobmanagement/Pagination";






export default function InterviewCandidatesList() {
  const [interviewDatas, setInterviewDatas] = useState([])

  const { data,refetch } = useGetAllInterviewsQuery({})
  useEffect(() => {

    if (data?.success) {
      setInterviewDatas(data.data)
    }

  }, [data?.data])

  const [currentPage, setCurrentPage] = useState(1);
  const [sortedData, setSortedData] = useState([]);




  const totalItems = data?.data?.length
  const totalPages = (data?.data.length / 10) + 1;
  const start = (currentPage - 1) * 10;
  const end = start + 10;


  useEffect(() => {
    setSortedData(data?.data.slice(start, end))
  }, [data?.data, currentPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    refetch()

  };
  console.log(data)
  console.log(interviewDatas)
  return (
    <div className="mt-8 min-h-screen">
      <div className="py-4 border-gray-200 flex justify-between">
        <h2 className="text-lg md:text-[32px] font-semibold text-gray-900">
          Candidates List
        </h2>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="w-full min-w-[1000px]">
          <thead className="bg-primary">
            <tr>
              {[
                "Interview Title",
                "Interview Date",
                "Candidate Name",
                "Position",
                "Interview Link",
                "Action",
              ].map((header) => (
                <th
                  key={header}
                  className="font-normal py-3 text-left text-base lg:text-xl text-white"
                >
                  <div
                    className={`flex ${header === "Interview Title" ? "ml-3" : ""
                      }`}
                  >
                    {header}
                    {["Interview Title", "Candidate Name", "Position"].includes(
                      header
                    ) ? (
                      <>
                        <CgArrowsV className="my-auto ml-1 cursor-pointer hover:bg-green-600 rounded-full" />
                      </>
                    ) : (
                      <></>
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
                  <div className="ml-3">{entry.interviewTitle}</div>
                </td>
                <td className="py-4 text-sm md:text-[16px] text-info">
                  {entry.interviewDate && new Date(entry.interviewDate).toLocaleTimeString()}  |  {entry.interviewDate && new Date(entry.interviewDate).toDateString()}
                </td>
                <td className="py-4 text-sm md:text-[16px] text-info">
                  {entry?.jobApplication.jobSeeker?.fullName}
                </td>
                <td className="py-4 text-sm md:text-[16px] text-info">
                  {entry?.jobApplication?.job?.title}
                </td>
                <td className="py-4 text-sm md:text-[16px] text-info">
                  <a
                    href={entry.interviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Join Interview
                  </a>
                </td>
                <td className="py-4 text-sm md:text-[16px] text-info cursor-pointer hover:underline text-primary underline">
                  <Link to={`/dashboard/chat?jobSeekerId=${entry.jobApplication.jobSeekerId}&&jobPostId=${entry.jobApplication.jobId}`}>
                    Chat Now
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
