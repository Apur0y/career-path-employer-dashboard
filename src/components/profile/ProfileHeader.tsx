import { Edit2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ButtonChange from "../shared/ButtonChange";
import HeadAboutModal from "./modal/HeadAboutModal";
import { useDeleteCandidateByIdMutation } from "../../redux/features/candidate/candidateSlice";
import { toast } from "sonner";

type ProfileHeaderProps = {
  name?: string;
  title?: string;
  phone?: string;
  email?: string;
  location?: string;
  imageUrl?: string;
  handleUpdateStatus: () => void;
  status: string;
  id:string;
};

const ProfileHeade = (props: ProfileHeaderProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate=useNavigate()

  const [deleteCandidate]=useDeleteCandidateByIdMutation()

  const handleAboutMode = () => {
    props.handleUpdateStatus();
  };

  const handleDelete=async(id:string)=>{
    try {
      const res=await deleteCandidate(id);
      if(res.data?.success){
        toast.success("Candidate Delete Success");
        navigate("/dashboard/candidates-list")
      }
    } catch (error) {
      
    }
    

  }

  return (
    <div className="mx-auto bg-white shadow-sm border border-[#9191914D] rounded-lg p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
      {/* Profile Image */}
      <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
        {props.imageUrl ? (
          <img
            src={props.imageUrl}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-20 h-20 bg-blue-200 rounded-full"></div>
        )}
      </div>

      {/* Profile Info */}
      <div className="flex-1 w-full">
        {/* Header */}
        <div className="flex justify-between items-center md:items-start flex-col sm:flex-row gap-3">
          <div>
            <h2 className="text-xl lg:text-4xl xl:text-[48px] font-bold">
              {props.name || "John Doe"}
            </h2>
            <p className="text-subtitle text-sm md:text-[28px]">
              {props.title || "Frontend Developer"}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {props.status === "PENDING" ? (
              <div className="flex flex-col gap-4">
              <Link to={`/dashboard/candidates-list/interview-call/${props.id}`}>
                  <ButtonChange title="Select Candidate " />
                </Link>

                <button
                  onClick={() => handleAboutMode()}
                  className="px-3 py-[11px] border border-red-500 bg-red-50 text-red-500 font-semibold rounded-md hover:bg-red-100 cursor-pointer"
                >
                  <Edit2 size={14} className="inline-block mr-1" />
                  Reject Candidate
                </button>
              </div>
            ) : props.status === "SELECTED" ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-2 py-1 border-l-4 border-green-500 bg-green-50">
                  <span className="text-sm font-medium text-green-700">
                    Selected
                  </span>
                </div>
                <br />
              </div>
            ) : (
              <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-2 py-1 border-l-4 border-red-500 bg-red-50">
                <span className="text-sm font-medium text-red-700">
                  Rejected
                </span>
              </div>
              <button onClick={()=>handleDelete(props.id)} className="bg-red-400 border border-red-400 py-1 px-4 rounded-lg text-white cursor-pointer  hover:bg-gray-100 hover:text-background-dark hover:border-gra transition-all duration-300">Delete</button>
              </div>
            )}
          </div>
        </div>

        {/* Contact Details */}
        <div className="mt-4 flex flex-col sm:flex-row sm:divide-x divide-gray-300 gap-5 text-sm text-gray-700">
          {/* Phone */}
          <div className="sm:pb-0 sm:pr-4">
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span className="font-medium">Phone:</span>
            </div>
            <span className="ml-1 block text-gray-600">
              {props.phone || "+8801000000000"}
            </span>
          </div>

          {/* Email */}
          <div className="sm:pb-0 sm:pr-4">
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span className="font-medium">Email:</span>
            </div>
            <span className="ml-1 block text-gray-600">
              {props.email || "example@mail.com"}
            </span>
          </div>

          {/* Location */}
          <div className="sm:pb-0 sm:pr-4">
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span className="font-medium">Location:</span>
            </div>
            <span className="ml-1 block text-gray-600">
              {props.location || "Unknown Location"}
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <HeadAboutModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default ProfileHeade;
