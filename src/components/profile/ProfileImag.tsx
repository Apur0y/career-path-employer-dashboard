import { Camera } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "sonner";

interface ProfileHeaderProps {
  profileImage: string;
  onImageUpdate: (file: File) => void; // Now expects a File object
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profileImage,
  onImageUpdate,
}) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
    if (!validImageTypes.includes(file.type)) {
      toast.error("Please select a valid image file (JPEG, PNG, or GIF)");
      return;
    }

    // Immediately pass the file to parent component
    onImageUpdate(file);

    // Show loading state
    setIsLoading(true);

    // Generate preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreviewImage(result);
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid lg:grid-cols-3 items-center gap-10">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 col-span-2">
        <div
          className="relative w-52 h-52 rounded-full overflow-hidden group cursor-pointer shadow-lg"
          onClick={handleImageClick}
        >
          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <>
              <img
                src={previewImage || profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log("Image failed to load:", e.target.dispatchEvent);
                }}
                onLoad={() => {
                  console.log("Image loaded successfully");
                }}
              />
              <div className=" inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                <Camera className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </>
          )}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
