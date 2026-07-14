import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { useGetMyJobPostsQuery, useUpdateJobPostMutation } from "../../../redux/features/job/jobSlice";
import { toast } from "sonner";
import { FiUpload } from "react-icons/fi";

export default function JobUpdateForm() {
    const { id } = useParams()
    const [updatePostJob] = useUpdateJobPostMutation()
    const { data: posts } = useGetMyJobPostsQuery({})
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const currentPost = posts?.data?.data.find((post: any) => post.id === id);
   


    const { control, handleSubmit } = useForm({
        defaultValues: {
            jobTitle: currentPost?.title || "",
            experience: currentPost?.experience || "",
            deadline: currentPost?.deadline?.split("T")[0] || "",
            location: currentPost?.location || "",
            salaryType: currentPost?.salaryType,
            jobType: currentPost?.jobType,
            salaryRange: currentPost?.salaryRange || "",
            companyLogo: currentPost?.companyLogo,
            description: currentPost?.features?.find((f:any) => f.featureTitle === "Description")?.paragraph || ""
        }
    });

    const [newSkill, setNewSkill] = useState("");
    const [skills, setSkills] = useState(currentPost?.skills || []);
    const [responsibilities, setResponsibilities] = useState(
        currentPost?.features?.find((f:any) => f.featureTitle === "Responsibilities")?.point || [""]
    );
    const [requirements, setRequirements] = useState(
        currentPost?.features?.find((f:any) => f.featureTitle === "Requirements:")?.point || [""]
    );
    
    const [customSections, setCustomSections] = useState(() => {
        return (
            currentPost?.features
                ?.filter((f:any) => !["Description", "Responsibilities", "Requirements:", "Why Join SM Technology?:"].includes(f.featureTitle))
                .map((f:any, i:any) => ({
                    id: Date.now() + i,
                    title: f.featureTitle,
                    points: f.point || []
                })) || []
        );
    });

    // Initialize preview URL with existing image if available
    useState(() => {
        if (currentPost?.companyLogo && typeof currentPost.companyLogo === 'string') {
            setPreviewUrl(currentPost.companyLogo);
        }
    });

    const addSkill = () => {
        const skill = newSkill.trim();
        if (skill && !skills.includes(skill)) {
            setSkills([...skills, skill]);
            setNewSkill("");
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            // Validate file type
            if (!selectedFile.type.startsWith('image/')) {
                toast.error('Please select a valid image file');
                return;
            }
            
            // Validate file size (e.g., max 5MB)
            if (selectedFile.size > 5 * 1024 * 1024) {
                toast.error('File size should be less than 5MB');
                return;
            }
            
            setFile(selectedFile);
            // Create preview URL
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
        }
    };

    const removeFile = () => {
        setFile(null);
        if (previewUrl && previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(currentPost?.companyLogo || null);
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter((skill: any) => skill !== skillToRemove))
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
        setCustomSections(customSections.map((section: any) =>
            section.id === sectionId ? { ...section, title: newTitle } : section
        ))
    }

    const addCustomSectionPoint = (sectionId: number) => {
        setCustomSections(customSections.map((section: any) =>
            section.id === sectionId ? { ...section, points: [...section.points, ""] } : section
        ))
    }

    const updateCustomSectionPoint = (sectionId: number, pointIndex: number, value: string) => {
        setCustomSections(customSections.map((section: any) =>
            section.id === sectionId ? {
                ...section,
                points: section.points.map((point:any, index:any) =>
                    index === pointIndex ? value : point
                )
            } : section
        ))
    }

    const removeCustomSection = (sectionId: number) => {
        setCustomSections(customSections.filter((section: any) => section.id !== sectionId))
    }

    const navigate = useNavigate()

    const onSubmit = async (data: any) => {
        try {
            // Create FormData if there's a new file to upload
            const formData = new FormData();
            
            // Prepare the job data
            const jobData = {
                title: data.jobTitle,
                experience: data.experience,
                deadline: new Date(data.deadline).toISOString(),
                location: data.location,
                salaryType: data.salaryType,
                jobType: data.jobType,
                salaryRange: data.salaryRange,
                skills: skills.filter((skill: any) => skill.trim() !== ""),
                companyLogo:data.companyLogo,
                features: [
                    {
                        featureTitle: "Description",
                        paragraph: data.description
                    },
                    {
                        featureTitle: "Responsibilities",
                        point: responsibilities.filter((r:any) => r.trim() !== "")
                    },
                    {
                        featureTitle: "Requirements:",
                        point: requirements.filter((r:any) => r.trim() !== "")
                    },
                    ...customSections.map((section: any) => ({
                        featureTitle: section.title,
                        point: section.points.filter((p:any) => p.trim() !== "")
                    }))
                ],
            };

            let submitData: any;
            
            if (file) {
                // If there's a new file, send as FormData
                formData.append('file', file);
                formData.append('data', JSON.stringify(jobData));
                submitData = formData;
            } else {
                // If no new file, send as regular JSON
                // Include existing companyLogo if it exists and no new file is selected
                if (currentPost?.companyLogo) {
                    jobData.companyLogo = currentPost.companyLogo;
                }
                submitData = jobData;
            }

            console.log("Final structured data to send:", file ? 'FormData with file' : jobData);
            
            const res = await updatePostJob({ 
                id: id as string, 
                data: submitData,
            });
            
            console.log(res);
            if (res && "data" in res && res.data?.success) {
                toast.success("Job Updated Successfully!");
                navigate("/dashboard/job-posting");
            } else {
                toast.error("Failed to update job post");
            }

        } catch (error) {
            console.log(error);
            toast.error("An error occurred while updating the job post");
        }
    }

    return (
        <div className="min-h-screen py-8 md:px-4">
            <div className="max-w-[917px] mx-auto bg-white rounded-lg shadow-sm p-5 md:p-12">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">Update Job Post</h1>
                    <p className="text-subtitle">
                        Create job listings that attract top talent. Fill in the details below to post your job and start receiving
                        applications today.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Job Title and Experience */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="jobTitle" className="block text-sm md:text-xl font-medium mb-2">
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
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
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
                                defaultValue="1-year"
                                render={({ field }) => (
                                    <select
                                        {...field}
                                        id="experience"
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent bg-white"
                                    >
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
                                defaultValue="2023-08-25"
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="deadline"
                                        type="date"
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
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
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
                                    />
                                )}
                            />
                        </div>
                    </div>

                    {/* Salary Type and Range */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent bg-white"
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
                                        placeholder="25,000 BDT"
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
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
                                        id="jobType"
                                        className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent bg-white"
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
                            {skills?.map((skill:any, index:any) => (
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
                    <div>
                        <h2 className="block text-sm md:text-xl font-medium mb-4">Company Logo</h2>
                        <div className="space-y-4">
                            {/* Current/Preview Image */}
                            {previewUrl && (
                                <div className="flex items-center gap-4">
                                    <img
                                        src={previewUrl}
                                        alt="Company Logo"
                                        className="w-20 h-20 object-cover rounded-lg border-2 border-gray-200"
                                    />
                                    <div className="flex flex-col gap-2">
                                        <span className="text-sm text-gray-600">
                                            {file ? `New file: ${file.name}` : 'Current logo'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={removeFile}
                                            className="text-red-500 hover:text-red-700 text-sm self-start"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Upload Button */}
                            <div className="flex items-center gap-4">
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
                                                onChange={(e) => handleFileChange(e)}
                                            />
                                            <label
                                                htmlFor="companyLogo"
                                                className="flex items-center justify-center px-6 py-2 bg-gray-600 text-white font-semibold rounded-md cursor-pointer hover:bg-gray-700 transition-all"
                                            >
                                                <FiUpload className="mr-2" /> 
                                                {file ? 'Change Image' : previewUrl ? 'Update Image' : 'Upload Image'}
                                            </label>
                                        </div>
                                    )}
                                />
                                <span className="text-sm text-gray-500">
                                    Max size: 5MB. Supported formats: JPG, PNG, GIF
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Job Description */}
                    <div>
                        <h2 className="text-xl md:text-[28px] font-semibold mb-4">Job Description:</h2>
                        <Controller
                            name="description"
                            control={control}
                            render={({ field }) => (
                                <textarea
                                    {...field}
                                    id="description"
                                    rows={6}
                                    placeholder="Enter job description..."
                                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent resize-none"
                                />
                            )}
                        />
                    </div>

                    {/* Responsibilities */}
                    <div>
                        <h3 className="text-xl md:text-[28px] font-medium mb-4">Responsibilities:</h3>
                        <div className="space-y-3">
                            {responsibilities.map((responsibility:any, index:any) => (
                                <input
                                    key={index}
                                    type="text"
                                    placeholder="Enter Responsibilities Point"
                                    value={responsibility}
                                    onChange={(e) => updateResponsibility(index, e.target.value)}
                                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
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
                            {requirements.map((requirement:any, index:any) => (
                                <input
                                    key={index}
                                    type="text"
                                    placeholder="Enter Requirements Point"
                                    value={requirement}
                                    onChange={(e) => updateRequirement(index, e.target.value)}
                                    className="w-full px-6 py-[19px] border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-transparent"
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

                    {/* Dynamic Custom Sections */}
                    {customSections.map((section:any) => (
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
                                {section.points.map((point:any, pointIndex:any) => (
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
                            className="flex text-xl font-semibold items-center cursor-pointer"
                        >
                            <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Feature Section
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 pt-6">
                        <button
                            type="submit"
                            onClick={handleSubmit(onSubmit)}
                            className="px-6 py-2 bg-primary text-white rounded-md font-semibold hover:bg-green-700 cursor-pointer"
                        >
                            Update Post
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}