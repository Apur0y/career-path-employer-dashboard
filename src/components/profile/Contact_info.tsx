import { useState } from "react";
import { Link } from "react-router-dom";
import SocialLinksAddModal from "./modal/SocialLinksAddModal";
import SocialLinksEditModal from "./modal/SocialLinksEditModal";

type SocialLink = {
  label: string;
  url: string;
};

type ContactInfoProfileProps = {
  socialLinks?: SocialLink[];
};

const defaultLinks: SocialLink[] = [
  { label: "LinkedIn", url: "https://linkedin.com/in/ux_saifur_info" },
  { label: "Portfolio", url: "https://behance.net/ux_saifur_info" },
  { label: "Facebook", url: "https://facebook.com/ux_saifur_info" },
];

const ContactInfoProfile: React.FC<ContactInfoProfileProps> = ({
  socialLinks,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);

  const data =
    socialLinks && socialLinks.length > 0 ? socialLinks : defaultLinks;

  return (
    <div>
      <div className="flex items-center justify-between mb-4 border-b border-[#ccc] pb-3">
        <h2 className="lg:text-4xl md:text-2xl text-xl font-medium flex items-center gap-1">
          Contact Information & Social Links
        </h2>
        {/* Add button (optional) */}
        {/* <button
          onClick={() => setIsModalOpen(true)}
          className="text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors duration-300"
        >

"linkedin_profile_url": null,
                "personal_website_url": null,
                "other_social_media": "Facebook",
                "other_social_media_url": "https://www.vipazade.info",
                "github_url": null,
                "twitter_url": null,
                "portfolio_url": null




          <Plus className="w-4 h-4" />
          <span className="text-sm">Add</span>
        </button> */}
      </div>

      <div>
        {data.map((item, index) => (
          <div key={index} className="flex justify-between items-start pb-4">
            <div className="space-y-2">
              <p className="text-base text-secondary font-medium">
                {item.label}:
              </p>
              <Link
                to={item.url}
                target="_blank"
                className="text-sm text-[#009DFF] underline cursor-pointer break-words"
              >
                {item.url}
              </Link>
            </div>
            {/* Optional edit */}
            {/* <button
              onClick={() => setIsModalOpenEdit(true)}
              className="text-subtitle hover:text-gray-700 mt-2"
            >
              ✎ Edit
            </button> */}
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <SocialLinksAddModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />

      {/* Edit Modal */}
      <SocialLinksEditModal
        isModalOpenEdit={isModalOpenEdit}
        setIsModalOpenEdit={setIsModalOpenEdit}
      />
    </div>
  );
};

export default ContactInfoProfile;
