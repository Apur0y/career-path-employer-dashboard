/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseUrlApi } from "../../api/baseUrlApi";

// Define types for the API responses
type JobSeeker = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  password: string;
  profilePic: string;
  phone: string;
  preferredContactMethod: string;
  passwordChangedAt: string | null;
  isVerified: boolean;
  isResetPassword: boolean;
  canResetPassword: boolean;
  isResentOtp: boolean;
  role: string;
  isSubscribed: boolean;
  companyName: string;
  joiningDate: string | null;
  planExpiration: string;
  address: string | null;
  city: string | null;
  zipCode: string | null;
  status: string;
  subscriptionType: string;
  planId: string;
  totalPayPerJobCount: number;
  createdAt: string;
  updatedAt: string;
};

type JobFeature = {
  featureTitle: string;
  paragraph?: string;
  point?: string[];
};

type Job = {
  id: string;
  jobId: string;
  title: string;
  experience: string;
  deadline: string;
  location: string;
  salaryType: string;
  salaryRange: string;
  skills: string[];
  features: JobFeature[];
  userId: string;
  companyId: string;
  jobType: string;
  status: string;
  noOfApplicants: number;
  createdAt: string;
  updatedAt: string;
};

type SocialMedia = {
  linkedin_profile_url: string;
  personal_website_url: string;
  other_social_media: string;
  other_social_media_url: string;
  github_url: string | null;
  twitter_url: string | null;
  portfolio_url: string | null;
};

type JobExperience = {
  job_title: string;
  company_name: string;
  start_date: string;
  end_date: string;
  job_description: string;
  skills: string[];
  achievements: string[];
};

type Education = {
  degree: string;
  institution_name: string;
  major: string;
};

type Profile = {
  socialMedia: SocialMedia;
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  profileId: string;
  email: string;
  countryRegion: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  JobTitle: string;
  jobDescription: string;
  jobExperience: JobExperience[];
  education: Education[];
  certifications: any[]; // You might want to define a proper type for certifications
  skills: string[];
  languages: any[]; // You might want to define a proper type for languages
  aboutMe: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

type CandidateData = {
  id: string;
  jobId: string;
  jobSeekerId: string;
  profileId: string;
  status: string;
  appliedAt: string;
  createdAt: string;
  updatedAt: string;
  jobSeeker: JobSeeker;
  job: Job;
  profile: Profile;
};

export type CandidateResponse = {
  success: boolean;
  statusCode: number;
  message: string;
  data: CandidateData;
};

type UpdateStatusResponse = {
  success: boolean;
  statusCode: number;
  message: string;
};

const candidateApi = baseUrlApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCandidates: builder.query({
      query: () => "/apply/candidates",
      providesTags: ["Candidates"],
    }),
    getAllMyCandidates: builder.query({
      query: () => "/apply/my-candidates",
      providesTags: ["Candidates"],
    }),
    getCandidateById: builder.query({
      query: (id) => `/apply/candidates/${id}`,
      providesTags: ["Candidates"],
    }),
    deleteCandidateById: builder.mutation({  
      query: (id) => ({
        url: `/apply/delete-job-applicant/${id}`,
        method: "DELETE",
      }),
      invalidatesTags:["Candidates"]

    }),

    createInterviewsSchedule: builder.mutation({
      query: (data) => ({
        url: `/interviews/create-schedule`,
        method: "POST",
        body: data,

      }),
       invalidatesTags:["Candidates"]

    }),

    getAllInterviews: builder.query({
      query: () => ({
        url: "/interviews/company",
        method: "GET"
      }),
        providesTags: ["Candidates"],
    }),



    updateCandidateStatus: builder.mutation<
      UpdateStatusResponse,
      { id: string; status: string }>({
        query: ({ id, status }) => ({
          url: `/apply/${id}/status`,
          method: "PATCH",
          body: { status },
        }),
        invalidatesTags: ["Candidates"], // This will refetch queries tagged with "Candidates"
      }),
  }),
});

export const {
  useGetAllInterviewsQuery,
  useCreateInterviewsScheduleMutation,
  useGetAllCandidatesQuery,
  useGetAllMyCandidatesQuery,
  useGetCandidateByIdQuery,
  useUpdateCandidateStatusMutation,
  useDeleteCandidateByIdMutation
} = candidateApi;
