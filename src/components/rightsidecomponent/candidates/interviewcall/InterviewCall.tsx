"use client"

import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useCreateInterviewsScheduleMutation, useGetCandidateByIdQuery } from "../../../../redux/features/candidate/candidateSlice";

interface FormData {
  jobApplicationId: string;
  interviewTitle: string;
  date: Date;
  time: string;
  platform: string;
  interviewLink: string;
}

export default function CandidateInfo() {


   const { id } = useParams<{ id: string }>();
  const { data: candidateData, isLoading, isError, error } = useGetCandidateByIdQuery(id || "");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
     defaultValues: {
      jobApplicationId: id || "",
      interviewTitle: "Job Interview",
      
      time: "09:30",
      platform: "GOOGLE_MEET",
      interviewLink: "https://meet.google.com/abc-defg-hij",
    },
  })



  const [createInterview, ]= useCreateInterviewsScheduleMutation();

  const navigate=useNavigate()

  const onSubmit = async(formData: FormData) => {
   
     if (!id) {
      console.error("Job application ID is missing");
      return;
    }

    try {
       const interviewData = {
        jobApplicationId: formData.jobApplicationId,
        interviewTitle: formData.interviewTitle,
        interviewDate: new Date(`${formData.date}T${formData.time}:00Z`).toISOString(),
        interviewTime: formData.time,
        interviewPlatform: formData.platform,
        interviewLink: formData.interviewLink
      };
      console.log("FromDate",interviewData)
      await createInterview(interviewData);
      toast.success("Interview scheduled successfully");
  navigate("/dashboard/interview-list")
      
    } catch (error:any) {
      console.error("Failed to schedule interview:", error);
      toast.error(error?.message)
    }
   
  }

  // const printData = () => {
  //   if (formData) {
  //     console.log("Printing Form Data:", formData)
  //     alert(`Form Data:\n${JSON.stringify(formData, null, 2)}`)
  //   }
  // }
 if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }


    if (isError || !candidateData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600  mb-2">
            Error loading candidate data
          </h2>
          <p className="text-gray-600">
            {error ? (error as any)?.data?.message || "Unknown error" : "Candidate not found"}
          </p>
        </div>
      </div>
    );
  }
console.log("candidite Data", candidateData)
  const candidate = candidateData?.data?.profile || {};
  return (
    <div className="min-h-screen  md:p-6">
      <div className="max-w-[1040px] mx-auto bg-white p-8 md:p-12">
        {/* Candidate Information Section */}
        <div className="bg-white rounded-lg  mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">Candidate Information</h1>

          <div className=" rounded-lg p-6 border border-gray-200 ">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl md:text-[32px] font-bold ">{candidate?.firstName} {candidate?.lastName}</h2>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Selected
              </span>
            </div>

            <p className="text-subtitle text-2xl mb-4">{candidate?.JobTitle}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-700">Phone:</p>
                  <p className="text-sm text-gray-600">{candidate?.phoneNumber}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-700">Email:</p>
                  <p className="text-sm text-gray-600">{candidate?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-700">Location:</p>
                  <p className="text-sm text-gray-600">{candidate?.city}, {candidate?.countryRegion}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interview Scheduler Section */}
        <div className="bg-white rounded-lg   ">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Interview scheduler</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6  border border-gray-200 p-6">
            {/* Interview Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interview Title</label>
              <input
                {...register("interviewTitle", { required: "Interview title is required" })}
                type="text"
                className="w-full py-[19px] px-6  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                placeholder="UI/UX Designer Initial Interview"
              />
              {errors.interviewTitle && <p className="mt-1 text-sm text-red-600">{errors.interviewTitle.message}</p>}
            </div>

            {/* Date and Time Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  {...register("date", { required: "Date is required" })}
                  type="date"
                  className="w-full py-[19px] px-6  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <select
                  {...register("time", { required: "Time is required" })}
                  className="w-full py-[19px] px-6  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="09:30">09:30 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="10:30">10:30 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="14:30">02:30 PM</option>
                  <option value="15:00">03:00 PM</option>
                </select>
                {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>}
              </div>
            </div>

            {/* Platform and Link Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Interview Platform</label>
                <select
                  {...register("platform", { required: "Platform is required" })}
                  className="w-full py-[19px] px-6  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="GOOGLE_MEET">Google Meet</option>
                  <option value="ZOOM">Zoom</option>
                  <option value="TEAMS">Microsoft Teams</option>
                  <option value="SKYPE">Skype</option>
                </select>
                {errors.platform && <p className="mt-1 text-sm text-red-600">{errors.platform.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interview Link <span className="text-xs text-gray-500">(Auto Generate)</span>
                </label>
                <input
                  {...register("interviewLink", { required: "Interview link is required" })}
                  type="url"
                  className="w-full py-[19px] px-6  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://meet.google.com/abc-defg-hij"
                />
                {errors.interviewLink && <p className="mt-1 text-sm text-red-600">{errors.interviewLink.message}</p>}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors cursor-pointer"
              >
                Cancel, Maybe Letter
              </button>
              <button
                type="submit"
                className="px-6 py-2 text-white bg-primary rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors cursor-pointer"
              >
                Save & Set Interview
              </button>
            </div>
          </form>
        </div>

       
      </div>
    </div>
  )
}
