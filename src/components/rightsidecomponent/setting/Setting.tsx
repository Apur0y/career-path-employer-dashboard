/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import EditProfileModal from "./EditProfileModal";
import {
  useGetMyCompanyQuery,
  useUpdateCompanyMutation,
} from "../../../redux/features/company/companySlice";
import { Company } from "../../../types/AllTypes";
import { toast } from "sonner";
import { useGetCurrentUserQuery } from "../../../redux/features/auth/auth";
import ProfileHeader from "../../profile/ProfileImag";
import { Link } from "react-router-dom";

export default function CompanyComponent() {
  const [profile, setProfile] = useState<Company>({
    id: "",
    companyName: "",
    industryType: "",
    phoneNumber: "",
    email: "",
    website: "",
    description: "",
    address: "",
    logo: "",
    country: "",
    city: "",
    state: "",
    zipCode: "",
    userId: "",
    roleInCompany: "",
    createdAt: "",
    updatedAt: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState<string>("");

  const { data: info, refetch } = useGetMyCompanyQuery({});
  const { data: me } = useGetCurrentUserQuery({});
  const [updateProfile] = useUpdateCompanyMutation();

  // if(isLoading) return <SpiningLoading/>
  useEffect(() => {
    if (info?.data) {
      setProfile(info.data);
    }
    refetch();
  }, [info?.data, refetch]);

  const handleSaveHeaderInfo = (updatedInfo: Partial<Company>) => {
    setProfile((prev) => ({
      ...prev,
      companyName: updatedInfo.companyName ?? prev.companyName,
      phoneNumber: updatedInfo.phoneNumber ?? prev.phoneNumber,
      email: updatedInfo.email ?? prev.email,
      website: updatedInfo.website ?? prev.website,
    }));
  };

  const handleEdit = (section: keyof Company) => {
    setEditingSection(section);
    setTempValue(profile[section]);
  };

  const handleSave = async (section: keyof Company) => {
    setProfile((prev) => ({
      ...prev,
      [section]: tempValue,
    }));
    setEditingSection(null);
    setTempValue("");
    console.log(section, tempValue);
    try {
      const data = { [section]: tempValue };

      const res = await updateProfile({ data });
      console.log(res.data.message);
      if (res && res.data.success) {
        toast.success("Company updated successfully!");
        refetch();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleImageUpload = async (section: "profilePicture", data: any) => {
    console.log(section, data);
    // Update local state optimistically
    const formData = new FormData();

    if (section === "profilePicture") {
      if (data) {
        formData.append("file", data);
        // Only send what's needed
        // formData.append("bodyData", JSON.stringify({}));
      }
    }

    // Send the update request
    try {
      console.log(Object.fromEntries(formData.entries()));
      const res = await updateProfile({ data: formData });

      if (res.data?.success) {
        toast.success(`${section.toLocaleUpperCase()} updated successfully!`);
      } else {
        toast.error(`Failed to update ${section}`);
      }
    } catch (error) {
      console.error(`Failed to update ${section}:`, error);
      toast.error(`Failed to update ${section}`);
    }
  };

  const handleCancel = () => {
    setEditingSection(null);
    setTempValue("");
  };

  const EditButton = ({ section }: { section: keyof Company }) => (
    <button
      onClick={() => handleEdit(section)}
      className="flex items-center text-gray-500 hover:text-gray-700 text-sm"
    >
      <svg
        className="w-4 h-4 mr-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
      Edit
    </button>
  );

  return (
    <>
      <div className=" mx-auto bg-white p-8 border border-gray-200 rounded-lg">
        {/* Header Section */}
        <div className="relative flex justify-center items-center md:items-start md:justify-between mb-8">
          <div className="flex flex-col md:flex-row gap-3 items-center md:items-start space-x-6">
            {/* Company Logo */}
            <ProfileHeader
              profileImage={profile.logo}
              onImageUpdate={(image) =>
                handleImageUpload("profilePicture", image)
              }
            />

            {/* Company Info */}
            <div className="flex-1 ">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
                {profile.companyName}
              </h1>
              <p className="text-subtitle text-lg md:text-2xl mb-6">
                {profile.industryType}
              </p>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
                <div>
                  <div className="flex items-center text-gray-600 mb-1">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    Phone:
                  </div>
                  <p className="text-gray-800 text-sm">{profile.phoneNumber}</p>
                </div>

                <div>
                  <div className="flex items-center text-gray-600 mb-1">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Email:
                  </div>
                  <p className="text-gray-800 text-sm">{profile.email}</p>
                </div>

                <div>
                  <div className="flex items-center text-gray-600 mb-1">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"
                      />
                    </svg>
                    Website link:
                  </div>
                  <p className="text-gray-800 text-sm">{profile.website}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors text-xs absolute top-0 right-0 cursor-pointer"
          >
            Edit Profile
          </button>
        </div>

        {/* Company Description */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              Company Description
            </h2>
            <EditButton section="description" />
          </div>

          {editingSection === "description" ? (
            <div className="space-y-3">
              <textarea
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={6}
              />
              <div className="flex space-x-2">
                <button
                  onClick={() => handleSave("description")}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 cursor-pointer"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-700 leading-relaxed">
              {profile.description}
            </p>
          )}
        </div>

        {/* Industry Type */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              Industry type
            </h2>
            <EditButton section="industryType" />
          </div>
          <hr className="border-gray-200 mb-4" />

          {editingSection === "industryType" ? (
            <div className="space-y-3">
              <input
                type="text"
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="flex space-x-2">
                <button
                  onClick={() => handleSave("industryType")}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 cursor-pointer"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400  cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-800">{profile.industryType}</p>
          )}
        </div>

        {/* Location */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">Location</h2>
            <EditButton section="address" />
          </div>
          <hr className="border-gray-200 mb-4" />

          {editingSection === "address" ? (
            <div className="space-y-3">
              <input
                type="text"
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="City, Country"
              />
              <div className="flex space-x-2">
                <button
                  onClick={() => handleSave("address")}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 cursor-pointer"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 text-sm mt-1">{profile.address}</p>
            </div>
          )}
        </div>

        {/* Subscription Plan */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Subscription Plan
          </h2>
          <hr className="border-gray-200 mb-4" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Plan Name</p>
              <p className="text-gray-800 font-medium uppercase">
                {me?.data.subscriptionType}
              </p>
            </div>

            {/* here need to update subscription (Apu-Roy) */}
            <Link to="http://172.252.13.69:3000/#pricing" target="_blank" rel="noopener noreferrer">
              <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors cursor-pointer">
                Update your plan
              </button>
            </Link>

          </div>
        </div>
      </div>

      {/* Edit Profile Modal - Only for header info */}
      <EditProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        headerInfo={{
          companyName: profile.companyName,
          phoneNumber: profile.phoneNumber,
          email: profile.email,
          website: profile.website,
        }}
        onSave={handleSaveHeaderInfo}
      />
    </>
  );
}
