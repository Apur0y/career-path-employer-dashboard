import React, { useState } from "react";
import EductionAddModal from "./modal/EductionAddModal";
import EductionEditModal from "./modal/EductionEditModal";

type Education = {
  institute: string;
  degree: string;
  startDate: string;
  endDate: string;
  descriptions: string;
  type: "education" | "certification"; // For separating the two types
};

type EducationSectionProps = {
  education?: Education[];
};

const defaultData: Education[] = [
  {
    institute: "University of Berlin",
    degree: "Master of Business Administration (MBA), Marketing",
    startDate: "Jun 25, 2016",
    endDate: "Jun 25, 2018",
    descriptions:
      "Studied business fundamentals and advanced marketing strategies.",
    type: "education",
  },
  {
    institute: "Berlin Institute",
    degree: "Bachelor of Arts in Communications",
    startDate: "Jun 25, 2012",
    endDate: "Jun 25, 2016",
    descriptions: "Focused on communication theory and digital media.",
    type: "education",
  },
  {
    institute: "Coursera",
    degree: "Digital Marketing Certification",
    startDate: "Jan 10, 2019",
    endDate: "Apr 10, 2019",
    descriptions: "Certified in online marketing tools and SEO strategies.",
    type: "certification",
  },
];

const EducationSection: React.FC<EducationSectionProps> = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);

  const dataToRender =
    props.education && props.education.length > 0
      ? props.education
      : defaultData;

  const educationItems = dataToRender.filter(
    (item) => item.type === "education"
  );
  const certificationItems = dataToRender.filter(
    (item) => item.type === "certification"
  );

  return (
    <section>

        {/* Header */}
        <div className="flex items-center justify-between mb-4 border-b border-[#ccc] pb-3">
          <h2 className="lg:text-4xl md:text-2xl text-xl font-medium flex items-center gap-1">
            Education & Certifications
          </h2>
        </div>

        {/* Education Section */}
        <div className="mt-7">
          <h2 className="lg:text-2xl text-lg font-medium text-secondary mb-3">
            EDUCATIONS
          </h2>
          <div className="space-y-6">
            {educationItems.map((edu, index) => (
              <div
                key={index}
                className="flex justify-between items-start pb-4"
              >
                <div className="space-y-2">
                  <h3 className="md:text-lg text-base font-semibold text-secondary">
                    {edu.degree}
                  </h3>
                  <p className="text-subtitle">{edu.institute}</p>
                  <p className="text-base text-secondary font-medium">
                    Graduated:
                  </p>
                  <p className="text-sm text-subtitle">
                    Start Date: {edu.startDate} - End Date: {edu.endDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Section */}
        <div className="mt-7">
          <h2 className="lg:text-2xl text-xl font-medium text-secondary mb-3">
            CERTIFICATIONS
          </h2>
          <div className="space-y-6">
            {certificationItems.map((cert, index) => (
              <div
                key={index}
                className="flex justify-between items-start pb-4"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-secondary">
                    {cert.degree}
                  </h3>
                  <p className="text-subtitle">{cert.institute}</p>
                  <p className="text-base text-secondary font-medium">
                    Graduated:
                  </p>
                  <p className="text-sm text-subtitle">
                    Start Date: {cert.startDate} - End Date: {cert.endDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
  

      {/* Modals */}
      <EductionAddModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      <EductionEditModal
        isModalOpenEdit={isModalOpenEdit}
        setIsModalOpenEdit={setIsModalOpenEdit}
      />
    </section>
  );
};

export default EducationSection;
