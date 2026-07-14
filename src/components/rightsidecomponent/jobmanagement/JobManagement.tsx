'use client';
import { FiPlus } from "react-icons/fi";
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { CgArrowsV } from 'react-icons/cg';

import { Link } from 'react-router-dom';
import Pagination from "./Pagination"; // Your custom pagination component
import { useGetMyJobPostsQuery } from "../../../redux/features/job/jobSlice";
import { Job } from "../../../types/AllTypes";
import SpiningLoading from "../../shared/SpiningLoader";

const StatusBadge = ({ status }: { status: string }) => {
  const isOpen = status === 'ACTIVE';
  const bg = isOpen ? 'bg-green-100' : 'bg-red-100';
  const text = isOpen ? 'text-green-800' : 'text-red-800';
  const border = isOpen ? 'border-green-200' : 'border-red-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text} ${border} border`}>
      {status}
    </span>
  );
};

export default function JobManagement({ option }: { option: string }) {
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [sortedData, setSortedData] = useState<Job[]>([]);

  const { data: jobs = [], isLoading, refetch } = useGetMyJobPostsQuery({
    page: currentPage,  // Pass currentPage to API request
    limit: itemsPerPage // Pass itemsPerPage to API request
  });


  useEffect(() => {
    if (jobs?.data?.data) {
      setSortedData(jobs.data.data);
    }
    refetch();
  }, [jobs?.data?.data, refetch]);

  if (isLoading) return <SpiningLoading />;

  if (!sortedData || sortedData.length === 0) return (
    <div className="flex justify-between">
      <p>No Job Found!</p>
      <Link to='/dashboard/job-posting/new-job ' className='bg-background-dark p-3 text-white rounded-lg flex cursor-pointer hover:bg-neutral-800'>
        <FiPlus className="my-auto" /> Post a New Job
      </Link>
    </div>
  );

  const totalItems = jobs.data?.meta.total
  const totalPages = jobs.data?.meta.totalPage
;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    refetch()

  };

  const handleOrder = (head: string) => {
    console.log('Order button clicked for:', head);

    const sorted = Array.isArray(sortedData) ? [...sortedData].sort((a, b) => {
      if (head === 'Job ID') {
        return a.id.localeCompare(b.id);
      } else if (head === 'Posting Date') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (head === 'Salary Range') {
        const getMinSalary = (salaryRange: string) => {
          const match = salaryRange?.match(/\$([\d,]+)/);
          return match ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
        };
        return getMinSalary(a.salaryRange) - getMinSalary(b.salaryRange);
      } else if (head === 'No. of Applicants') {
        return (a.skills?.length || 0) - (b.skills?.length || 0);
      } else if (head === 'Deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      } else if (head === 'Time') {
        const getDaysSinceCreation = (createdAt: string) => {
          return Math.floor((new Date().getTime() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24));
        };
        return getDaysSinceCreation(a.createdAt) - getDaysSinceCreation(b.createdAt);
      }
      return 0;
    }) : [];

    setSortedData(sorted);
    setCurrentPage(1);
  };

  console.log(jobs.data)

  return (
    <div className="min-h-screen mt-8">
      <div className="py-4 border-gray-200 flex justify-between items-center">
        <h2 className="text-lg md:text-[32px] font-semibold text-gray-900">Job List</h2>
        <div>
          <div>
            {option === 'div' ? (
              <Link to='/dashboard/job-posting/new-job ' className='bg-background-dark p-3 text-white rounded-lg flex cursor-pointer hover:bg-neutral-800'>
                <FiPlus className="my-auto" /> Post a New Job
              </Link>
            ) : (
              <Link to="/dashboard/job-posting" className='underline hover:text-primary'>See More</Link>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="w-full min-w-[1200px]">
          <thead className="bg-primary">
            <tr>
              {['Job ID', 'Posting Date', 'Position', 'Salary Range', 'Status', 'No. of Applicants', 'Deadline', 'Time', 'Action'].map((header) => (
                <th key={header} className="font-normal py-3 text-left text-base lg:text-lg text-white">
                  <div className={`flex ${header === "Job ID" ? "ml-3" : ""}`}>
                    {header}
                    {!['Job ID', 'Posting Date', 'Action'].includes(header) && (
                      <CgArrowsV onClick={() => handleOrder(header)} className="my-auto ml-1 cursor-pointer hover:bg-green-600 rounded-2xl" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedData && sortedData.length > 0 ? (
              sortedData.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">
                    <div className='ml-3'>{job?.jobId}</div>
                  </td>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">{format(job?.createdAt, "MMM dd, yyyy | hh:mm a")}</td>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">{job?.title}</td>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">{job.salaryRange}</td>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">
                    <StatusBadge status={job.status} />
                  </td>
                  <Link to={`/dashboard/candidates/${job?.id}`}>
                    <td className="py-4 text-sm xl:text-[16px] text-subtitle pl-16 underline">{job?.noOfApplicants || "34"} Persons</td>
                  </Link>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">{format(job.deadline, "MMM dd, yyyy | hh:mm a")}</td>
                  <td className="py-4 text-sm xl:text-[16px] text-subtitle">
                    {Math.ceil((new Date(job?.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                  </td>
                  <td className="py-4 text-sm xl:text-[16px] cursor-pointer hover:underline text-primary underline">
                    <Link to={`/dashboard/job-posting/${job?.id}`}>Edit Job</Link>
                  </td>
                </tr>
              ))
            ) : null}
          </tbody>
        </table>

        {/* Pagination Component */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}