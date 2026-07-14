/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import AboutSection from "../../../profile/AboutSection";
import ContactInfoProfile from "../../../profile/Contact_info";
import EducationSection from "../../../profile/EducationSection";
import ExperienceSection from "../../../profile/Experience";
import ProfileHeade from "../../../profile/ProfileHeader";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetCandidateByIdQuery,
  useUpdateCandidateStatusMutation,
} from "../../../../redux/features/candidate/candidateSlice";
import { toast } from "sonner";
import SkillsSection from "../../../profile/SkillsSection";
import SpiningLoading from "../../../shared/SpiningLoader";

const ProfilePage: React.FC = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetCandidateByIdQuery(id as string);
  const [updateStatus] = useUpdateCandidateStatusMutation();
  const router =useNavigate()

  // Later in your code:
  const handleUpdateStatus = async () => {
    try {
      const result = await updateStatus({
        id: id as string,
        status: "REJECTED", // or "APPROVED", "PENDING", etc.
      });
      console.log(result);
      if (result.data?.success) {
        toast.success("Candidates Rejected Successful");
    router("/dashboard/candidates-list")
      }
      // Handle success
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading) return <p><SpiningLoading/></p>;
  if (error) return <p>Error fetching data</p>;

  const profile = data?.data?.profile;
  const jobSeeker = data?.data?.jobSeeker;



  
 

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  return (
    <div className="my-8 xl:mx-12 p-5 md:p-12 section-gap bg-white">
      <ProfileHeade
        name={`${profile?.firstName || ""} ${profile?.lastName || ""}`}
        title={profile?.JobTitle || "N/A"}
        phone={profile?.phoneNumber || ""}
        email={profile?.email || ""}
        location={`${profile?.city || ""}, ${
          profile?.countryRegion?.toUpperCase() || ""
        }`}
        imageUrl={jobSeeker?.profilePic || "https://example.com/default.jpg"}
        handleUpdateStatus={handleUpdateStatus}
        status={data?.data?.status as string}
        id={id as string}
      />

      <div className="my-12">
        <AboutSection
          defaultJobTitle={profile?.JobTitle || ""}
          defaultSummary={profile?.aboutMe || ""}
        />
      </div>

      <div className="flex w-full gap-12 flex-col md:flex-row items-start">
        <div className="md:w-1/2 flex flex-col">
          <EducationSection
            education={[
              ...(Array.isArray(profile?.education)
                ? profile.education.map((edu: any) => ({
                    institute: edu?.institution_name || "N/A",
                    degree: edu?.degree || "N/A",
                    startDate: "", // Update if dates are available
                    endDate: "",
                    descriptions: edu?.major || "",
                    type: "education" as const,
                  }))
                : []),
              ...(Array.isArray(profile?.certifications)
                ? profile.certifications.map((cert: any) => ({
                    institute: cert?.institution_name || "N/A",
                    degree: cert?.degree || "N/A",
                    startDate: "",
                    endDate: "",
                    descriptions: cert?.description || "",
                    type: "certification" as const,
                  }))
                : []),
            ]}
          />

          <ContactInfoProfile
            socialLinks={[
              {
                label: "LinkedIn",
                url: profile?.socialMedia?.linkedin_profile_url || "",
              },
              {
                label: "Website",
                url: profile?.socialMedia?.personal_website_url || "",
              },
              {
                label: profile?.socialMedia?.other_social_media || "Other",
                url: profile?.socialMedia?.other_social_media_url || "",
              },
              {
                label: "GitHub",
                url: profile?.socialMedia?.github_url || "",
              },
              {
                label: "Twitter",
                url: profile?.socialMedia?.twitter_url || "",
              },
              {
                label: "Portfolio",
                url: profile?.socialMedia?.portfolio_url || "",
              },
            ].filter((link) => link.url)} // filter empty URLs
          />
        </div>

        <div className="md:w-1/2">
          <ExperienceSection
            experiences={
              profile?.jobExperience?.map((exp: any, i: number) => ({
                experienceNumber: `Experience ${i + 1}`,
                title: exp.job_title,
                company: exp.company_name,
                date: `${new Date(
                  exp.start_date
                ).toLocaleDateString()} - ${new Date(
                  exp.end_date
                ).toLocaleDateString()}`,
                description: exp.job_description,
                hugs: null, // If needed, you can calculate or add later
              })) || []
            }
          />

          <SkillsSection
            skills={profile?.skills || []}
            onSkillsUpdate={() => {}} // Optional, pass actual function if editing
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
