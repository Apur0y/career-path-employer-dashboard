import React from "react";

interface SkillsSectionProps {
  skills: string[];
  onSkillsUpdate?: (skills: string[]) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {


  return (
    <section>
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-[#ccc] pb-3">
          <h2 className="lg:text-4xl md:text-2xl text-xl font-medium flex items-center gap-1">
            Skills
          </h2>
          {/* Optional: Enable add button */}
          {/* <button
            className="text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors duration-300"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add</span>
          </button> */}
        </div>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-3 pb-4">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-6 py-2 bg-gray-100 text-secondary rounded-full shadow hover:bg-gray-200 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No skills added yet.</p>
        )}
      </div>

      
    </section>
  );
};

export default SkillsSection;
