import { FC } from 'react';
import Link from 'next/link';  

interface InternshipPackage {
  id: number;
  title: string;
  icon: string;
  description: string;
}

interface InternshipDomain {
  id: number;
  icon: string;
  title: string;
}

interface TrainingProgram {
  id: number;
  title: string;
  icon: string;
  description: string;
}

const Navbar1: FC = () => {
  const internshipPackages: InternshipPackage[] = [
    {
      id: 1,
      title: "Essential Plan",
      icon: "/images/Group.png",
      description: "A short-term program ideal for gaining basic exposure and hands-on experience in specific domains",
    },
    {
      id: 2,
      title: "Web Development",
      icon: "/images/Group 16.png",
      description: "A medium-term internship offering a more in-depth learning experience, including real-world projects.",
    },
    {
      id: 3,
      title: "Mastery Plan",
      icon: "/images/Vector1.png",
      description: "A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship",
    },
  ];

  const internshipDomains: InternshipDomain[] = [
    { id: 1, icon: "/images/Group (1).png", title: "Web Development" },
    { id: 2, icon: "/images/Group 17.png", title: "Software Development" },
    { id: 3, icon: "/images/Group 20.png", title: "Android Development" },
    { id: 4, icon: "/images/Layer 2.png", title: "Machine Learning" },
    { id: 5, icon: "/images/Group 21.png", title: "Data Science" },
    { id: 6, icon: "/images/Group (2).png", title: "Cyber Security" },
    { id: 7, icon: "/images/Vector4.png", title: "Java Programming" },
    { id: 8, icon: "/images/Vector5.png", title: "Python Programming" },
    { id: 9, icon: "/images/Group (3).png", title: "UI/UX Design" },
    { id: 10, icon: "/images/Page-1.png", title: "Artificial Intelligence" },
  ];

  const trainingPrograms: TrainingProgram[] = [
    {
      id: 1,
      title: "Web Development",
      icon: "/images/Group (1).png",
      description: "Learn front-end and back-end coding skills to build functional websites.",
    },
    {
      id: 2,
      title: "Data Science",
      icon: "/images/Vector2.png",
      description: "Dive into artificial intelligence technologies, from machine learning to AI-driven solutions",
    },
    {
      id: 3,
      title: "Full Stack Development",
      icon: "/images/Layer 2 (1).png",
      description: "Comprehensive training in front-end and back-end for full web applications",
    },
  ];

  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Programs We Offer
      </span>{" "}
      <img
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="Expand"
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[90vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-white">
          Programs We Offer
        </h2>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          {/* Internship Packages */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Internship Packages
            </h3>
            {internshipPackages.map((item) => (
              <div key={item.id} className="cursor-pointer mb-4">
                <h2 className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                  <img className="w-6" src={item.icon} alt={item.title} />
                  {item.title}
                </h2>
                <p className="roboto-regular text-[10px] md:text-[11px] ps-7 pb-2 leading-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Internship Domains */}
          <div className="w-full md:w-fit pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Internship Domains
            </h3>
            <div className="space-y-7 mt-2"> {/* Add space between items */}
              {internshipDomains.map((item) => (
                <div key={item.id} className="cursor-pointer pb-3">
                  <h2 className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                    <img className="w-6" src={item.icon} alt={item.title} />
                    {item.title}
                  </h2>
                </div>
              ))}
            </div>
          </div>

          {/* Training Programs */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Trainings & Learning Programs
            </h3>
            <div className="text-start">
              {trainingPrograms.map((item) => (
                <div key={item.id} className="cursor-pointer mb-4">
                  <h2 className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                    <img className="w-6" src={item.icon} alt={item.title} />
                    {item.title}
                  </h2>
                  <p className="roboto-regular text-[10px] md:text-[11px] pb-2 ps-5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar1;
