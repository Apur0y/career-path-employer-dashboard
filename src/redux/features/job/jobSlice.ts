import {
  JobResponse,
  JobsListResponse,
  UpdateJobRequest,
} from "../../../types/AllTypes";
import { baseUrlApi } from "../../api/baseUrlApi";

// First, define the response type for the new endpoint
interface RecentAppliedCandidate {
  id: string;
  jobId: string;
  jobSeekerId: string;
  profileId: string;
  status: string;
  appliedAt: string;
  createdAt: string;
  updatedAt: string;
  jobSeeker: {
    id: string;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    profilePic: string;
  };
  job: {
    id: string;
    title: string;
  };
}

interface RecentAppliedCandidatesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: RecentAppliedCandidate[];
}

const jobApi = baseUrlApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllJobPosts: builder.query<JobsListResponse, void>({
      query: () => "/jobs/posts",
      providesTags: ["JobPosts"],
    }),

    getMyJobPosts: builder.query({
      query: ({ page = 1, limit = 10 }) => `/jobs/my-job-posts?page=${page}&limit=${limit}`,
      providesTags: ["MyJobPosts"],
    }),

    createJobPost: builder.mutation({
      query: (data) => ({
        url: "/jobs/create-job-post",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["JobPosts", "MyJobPosts"],
    }),

    deleteJobPost: builder.mutation<JobResponse, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["JobPosts", "MyJobPosts"],
    }),


      GetStatisticsEmployeeDashboard:builder.query({
        query:()=>"/statistics/employee-dashboard"
      }),


    updateJobPost: builder.mutation<
      JobResponse,
      { id: string; data: UpdateJobRequest }
    >({
      query: ({ id, data }) => ({
        url: `/jobs/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["JobPosts", "MyJobPosts"],
    }),

    // New endpoint for recent applied candidates
    getRecentAppliedCandidates: builder.query<
      RecentAppliedCandidatesResponse,
      void
    >({
      query: () => "/apply/recent-applied-candidates",
      providesTags: ["RecentAppliedCandidates"],
    }),
  }),
});

export const {
  useGetStatisticsEmployeeDashboardQuery,
  useCreateJobPostMutation,
  useGetMyJobPostsQuery,
  useGetAllJobPostsQuery,
  useDeleteJobPostMutation,
  useUpdateJobPostMutation,
  useGetRecentAppliedCandidatesQuery, // New hook for the recent applied candidates endpoint
} = jobApi;
