
import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useCreateJobPostMutation } from "../../../redux/features/job/jobSlice";
import { useGetMyCompanyQuery } from "../../../redux/features/company/companySlice";
import { toast } from "sonner";
import { useGetCurrentUserQuery } from "../../../redux/features/auth/auth";
import { FiUpload } from "react-icons/fi";


export default function JobPostingForm() {
  const { control, handleSubmit } = useForm();

  // const { data: user } = useGetCurrentUserQuery({});
  const [postJob] = useCreateJobPostMutation();
  const { data: company } = useGetMyCompanyQuery({});
  const { data: user } = useGetCurrentUserQuery({});



  const [skills, setSkills] = useState(["Software Engineer"])
  const [newSkill, setNewSkill] = useState("");

  const [responsibilities, setResponsibilities] = useState([""])
  const [requirements, setRequirements] = useState(["", "", "", ""])
  const [whyJoinPoints, setWhyJoinPoints] = useState(["", "", "", ""])
  const [isError, setIsError] = useState("")
  const [file, setFile] = useState<File | null>(null);  
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]; 
    if (selectedFile) {
      setFile(selectedFile);  
     
    }
    console.log(selectedFile)
  };

  console.log(file)

  type CustomSection = {
    id: number
    title: string
    points: string[]
  }
  const [customSections, setCustomSections] = useState<CustomSection[]>([])

  const addSkill = () => {
    const skill = newSkill.trim();
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setNewSkill("");
    }
  };



  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove))
  }

  const addResponsibilityPoint = () => {
    setResponsibilities([...responsibilities, ""])
  }

  interface UpdateResponsibilityFn {
    (index: number, value: string): void
  }

  const updateResponsibility: UpdateResponsibilityFn = (index, value) => {
    const updated = [...responsibilities]
    updated[index] = value
    setResponsibilities(updated)
  }

  const addRequirementPoint = () => {
    setRequirements([...requirements, ""])
  }

  interface UpdateRequirementFn {
    (index: number, value: string): void
  }

  const updateRequirement: UpdateRequirementFn = (index, value) => {
    const updated = [...requirements]
    updated[index] = value
    setRequirements(updated)
  }

  const addWhyJoinPoint = () => {
    setWhyJoinPoints([...whyJoinPoints, ""])
  }

  const updateWhyJoinPoint = (index: number, value: string) => {
    const updated = [...whyJoinPoints]
    updated[index] = value
    setWhyJoinPoints(updated)
  }

  // Functions for dynamic sections
  const addCustomSection = () => {
    const newSection = {
      id: Date.now(),
      title: "New Section",
      points: [""]
    }
    setCustomSections([...customSections, newSection])
  }

  const updateCustomSectionTitle = (sectionId: number, newTitle: string) => {
    setCustomSections(customSections.map(section =>
      section.id === sectionId ? { ...section, title: newTitle } : section
    ))
  }

  const addCustomSectionPoint = (sectionId: number) => {
    setCustomSections(customSections.map(section =>
      section.id === sectionId ? { ...section, points: [...section.points, ""] } : section
    ))
  }

  const updateCustomSectionPoint = (sectionId: number, pointIndex: number, value: string) => {
    setCustomSections(customSections.map(section =>
      section.id === sectionId ? {
        ...section,
        points: section.points.map((point, index) =>
          index === pointIndex ? value : point
        )
      } : section
    ))
  }

  const removeCustomSection = (sectionId: number) => {
    setCustomSections(customSections.filter(section => section.id !== sectionId))
  }

  const navigate = useNavigate()

const onSubmit = async (data: any) => {

  console.log(data)
  if (user?.data.isSubscribed == false && user.data.totalPayPerJobCount < 1) {
    alert("You do not have any plan!")
    return;
  }

  setLoading(true)
  const formData = new FormData();


  if (file) {
    formData.append("file", file);
  }
      const selectedDate = data.deadline;

    if (selectedDate) {
      // Convert selected date to ISO string with time set to 23:59:59Z
      const formattedDate = new Date(selectedDate);
      formattedDate.setHours(23, 59, 59, 999); // Set time to 23:59:59.999

      // Append the formatted date to the form data
      formData.append("deadline", formattedDate.toISOString());
    }
  

  // Append individual fields
  formData.append("title", data.jobTitle);
  formData.append("experience", data.experience);


 
  formData.append("location", data.location);
  formData.append("salaryType", data.salaryType);
  formData.append("salaryRange", data.salaryRange);
  formData.append("jobType", data.jobType);
  formData.append("companyId", company?.data?.id);

  // For arrays, append each item with indexed keys
  skills.filter(skill => skill.trim() !== "").forEach((skill, index) => {
    formData.append(`skills[${index}]`, skill);
  });

  // For complex nested objects, you might need to flatten them
  const features = [
    {
      featureTitle: "Description",
      paragraph: data.description
    },
    {
      featureTitle: "Responsibilities",
      point: responsibilities.filter(r => r.trim() !== "")
    },
    {
      featureTitle: "Requirements:",
      point: requirements.filter(r => r.trim() !== "")
    },
    {
      featureTitle: "Why Join Us?:",
      point: whyJoinPoints.filter(p => p.trim() !== "")
    },
    ...customSections.map(section => ({
      featureTitle: section.title,
      point: section.points.filter(p => p.trim() !== "")
    }))
  ];

  features.forEach((feature, index) => {
    formData.append(`features[${index}][featureTitle]`, feature.featureTitle);
    
    if (feature.paragraph) {
      formData.append(`features[${index}][paragraph]`, feature.paragraph);
    }
    
    if (feature.point && Array.isArray(feature.point)) {
      feature.point.forEach((point, pointIndex) => {
        formData.append(`features[${index}][point][${pointIndex}]`, point);
      });
    }
  });

  try {
    const res: any = await postJob(formData);
    console.log("Response:", res);

    if (res && "data" in res && res?.data?.success) {
      toast.success("Job Post Successfully Added!");
      setLoading(false);
      navigate("/dashboard/job-posting");
    } else if (res && "error" in res) {
      setIsError(res?.error.data?.message);
toast.warning(
  res?.error.data?.errorMessages[0]?.path
    ? `${res?.error.data?.errorMessages[0]?.path.toUpperCase()} is invalid`
    : res?.error.data?.message
    ? `${res?.error.data?.message} is required`
    : "Something went wrong"
);
      setLoading(false);
    }
  } catch (error) {
    console.error("Error posting job:", error);
    toast.error("Failed to post job. Please try again.");
    setLoading(false);
  }
};
  console.log(isError)
  return (
    <div className="min-h-screen py-8 md:px-4">
      <div className="max-w-[917px] mx-auto bg-white rounded-lg shadow-sm p-5 md:p-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl  md:text-5xl font-bold  mb-3">Post a New Job Opening</h1>
          <p className="text-subtitle">
            Create job listings that attract top talent. Fill in the details below to post your job and start receiving
            applications today.
          </p>
        </div>

        <div className="space-y-6">
          {/* Job Title and Experience */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="jobTitle" className="block text-sm md:text-xl font-medium  mb-2">
                Job Title
              </label>
              <Controller
                name="jobTitle"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="jobTitle"
                    type="text"
                    placeholder="Enter the job title"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                    required
                  />
                )}
              />
            </div>
            <div>
              <label htmlFor="experience" className="block text-sm md:text-xl font-medium mb-2">
                Experience Need
              </label>
              <Controller
                name="experience"
                control={control}
                defaultValue="0-year"
                render={({ field }) => (
                  <select
                    {...field}
                    id="experience"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent bg-white"
                  >
                    <option value="0-year">No experience/Career changer</option>
                    <option value="1-year">1 Year</option>
                    <option value="2-years">2 Years</option>
                    <option value="3-years">3 Years</option>
                    <option value="5-years">5+ Years</option>
                  </select>
                )}
              />
            </div>
          </div>

          {/* Application Deadline and Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="deadline" className="block text-sm md:text-xl font-medium mb-2">
                Application Deadline:
              </label>
              <Controller
                name="deadline"
                control={control}
                defaultValue={null}
                render={({ field }) => (
                  <input
                    {...field}
                    id="deadline"
                    type="date"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                  />
                )}
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="location" className="text-sm font-medium text-gray-700">
                  Location
                </label>
                <button type="button" className="text-blue-500 text-sm hover:underline">
                  Use Company Location
                </button>
              </div>
              <Controller
                name="location"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="location"
                    type="text"
                    placeholder="Berlin, Germany"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                  />
                )}
              />
            </div>
          </div>

          {/* Salary Type and Range */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="salaryType" className="block text-sm md:text-xl font-medium mb-2">
                Salary Type
              </label>
              <Controller
                name="salaryType"
                control={control}
                defaultValue="monthly"
                render={({ field }) => (
                  <select
                    {...field}
                    id="salaryType"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent bg-white"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="hourly">Hourly</option>
                  </select>
                )}
              />
            </div>
            <div>
              <label htmlFor="salaryRange" className="block text-sm md:text-xl font-medium mb-2">
                Salary Range
              </label>
              <Controller
                name="salaryRange"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="salaryRange"
                    type="text"
                    placeholder="3,500€"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                  />
                )}
              />
            </div>

            <div>
              <label htmlFor="jobType" className="block text-sm md:text-xl font-medium mb-2">
                Job Type
              </label>
              <Controller
                name="jobType"
                control={control}
                defaultValue="remote"
                render={({ field }) => (
                  <select
                    {...field}
                    id="salaryType"
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent bg-white"
                  >
                    <option value="remote">Remote</option>
                    <option value="onsite">Onsite</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                )}
              />
            </div>
          </div>

          {/* Skills Needed */}
          <div>
            <label className="block text-sm md:text-xl font-medium mb-2">Skills Needed</label>
            <div className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-md min-h-[50px] mb-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="ml-2 hover:text-red-500">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSkill()}
                placeholder="Type a skill and press Enter"
                className="flex-1 px-6 py-[14px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-700"
              >
                Add
              </button>
            </div>
          </div>

          {/* Image Upload */}
          <div className="flex items-center gap-4">
            <h2 className="block text-sm md:text-xl font-medium ">Upload Image : </h2>
            <Controller
              name="companyLogo"
              control={control}
              render={({ field }) => (
                <div className="relative">
                  <input
                    {...field}
                    type="file"
                    accept="image/*"
                    id="companyLogo"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={(e) => handleFileChange(e)}  // Handle file selection
                  />
                  {/* Custom Upload Button */}
                 
                  {/* File Name and Preview */}
                  {file ? (
                    <div className="mt-4 flex items-center space-x-2">
                      <img
                        src={URL.createObjectURL(file)}
                        alt="Logo Preview"
                        className="w-16 h-16 object-cover rounded-full"
                      />
                      <span className="text-sm text-gray-600">{file.name}</span>
                    </div>
                  ): <label
                    htmlFor="companyLogo"
                    className="flex items-center justify-center w-full px-6 py-2 bg-gray-600 text-white font-semibold rounded-md cursor-pointer hover:bg-blue-700 transition-all"
                  >
                    <FiUpload className="mr-2" /> Upload 
                  </label>
}


                </div>
              )}
            />
          </div>



          {/* Job Description */}
          <div>
            <h2 className="text-xl md:text-[28px] font-semibold  mb-4">Job Description:</h2>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <textarea
                  {...field}
                  id="description"
                  rows={6}
                  defaultValue=""
                  className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent resize-none"
                />
              )}
            />
          </div>

          {/* Responsibilities */}
          <div>
            <h3 className="text-xl md:text-[28px] font-medium mb-4">Responsibilities:</h3>
            <div className="space-y-3">
              {responsibilities.map((responsibility, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder="Enter Responsibilities Point"
                  value={responsibility}
                  onChange={(e) => updateResponsibility(index, e.target.value)}
                  className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                />
              ))}
              <button
                type="button"
                onClick={addResponsibilityPoint}
                className="flex items-center text-sm text-gray-600 hover:text-gray-800"
              >
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add point
              </button>
            </div>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="text-xl md:text-[28px] font-medium mb-4">Requirements:</h3>
            <div className="space-y-3">
              {requirements.map((requirement, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder="Enter Requirements Point"
                  value={requirement}
                  onChange={(e) => updateRequirement(index, e.target.value)}
                  className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                />
              ))}
              <button
                type="button"
                onClick={addRequirementPoint}
                className="flex items-center text-sm text-gray-600 hover:text-gray-800"
              >
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add point
              </button>
            </div>
          </div>

          {/* Why Join Us */}
          <div>
            <h3 className="text-xl md:text-[28px] font-medium mb-4">Why Join Us</h3>
            <div className="space-y-3">
              {whyJoinPoints.map((point, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder="Enter Why Join Point"
                  value={point}
                  onChange={(e) => updateWhyJoinPoint(index, e.target.value)}
                  className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring  focus:border-transparent"
                />
              ))}
              <button
                type="button"
                onClick={addWhyJoinPoint}
                className="flex items-center text-sm text-gray-600 hover:text-gray-800"
              >
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add point
              </button>
            </div>
          </div>

          {/* Dynamic Custom Sections */}
          {customSections.map((section) => (
            <div key={section.id} className="border-t border-gray-200 pt-6">
              <div className="flex justify-between items-center mb-4">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateCustomSectionTitle(section.id, e.target.value)}
                  className="text-xl md:text-[28px] font-medium bg-transparent border-none outline-none focus:bg-gray-50 px-2 py-1 rounded"
                  placeholder="Section Title"
                />
                <button
                  type="button"
                  onClick={() => removeCustomSection(section.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Remove Section"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="space-y-3">
                {section.points.map((point, pointIndex) => (
                  <input
                    key={pointIndex}
                    type="text"
                    placeholder="Enter point"
                    value={point}
                    onChange={(e) => updateCustomSectionPoint(section.id, pointIndex, e.target.value)}
                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
                  />
                ))}
                <button
                  type="button"
                  onClick={() => addCustomSectionPoint(section.id)}
                  className="flex items-center text-sm text-gray-600 hover:text-gray-800"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add point
                </button>
              </div>
            </div>
          ))}

          {/* Add Feature Button */}
          <div className="border-t border-gray-200 pt-6">
            <button
              type="button"
              onClick={addCustomSection}
              className="flex text-xl font-semibold items-center cursor-pointer "
            >
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Feature Section
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-6">
            {/* <button
              type="button"
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-gray-300 font-semibold hover:bg-gray-50 cursor-pointer"
            >
              Save as Draft
            </button> */}
            {
              loading?<> <button
              type="submit"
              onClick={handleSubmit(onSubmit)}
              className="px-6 py-2 bg-primary text-white rounded-md font-semibold hover:bg-green-700 cursor-pointer"
            >
              Posting...
            </button></>:   <button
              type="submit"
              onClick={handleSubmit(onSubmit)}
              className="px-6 py-2 bg-primary text-white rounded-md font-semibold hover:bg-green-700 cursor-pointer"
            >
              Post Job
            </button>
            }

         
          </div>
        </div>
      </div>
    </div>
  )
}