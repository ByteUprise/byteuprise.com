import { FC } from 'react';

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
      icon: "/icon/Group-3.png",
      description: "A short-term program ideal for gaining basic exposure and hands-on experience in specific domains",
    },
    {
      id: 2,
      title: "Web Development",
      icon: "/icon/Group 16.png",
      description: "A medium-term internship offering a more in-depth learning experience, including real-world projects.",
    },
    {
      id: 3,
      title: "Mastery Plan",
      icon: "/icon/Vector-6.png",
      description: "A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship",
    },
  ];

  const internshipDomains: InternshipDomain[] = [
    { id: 1, icon: "/icon/Group.png", title: "Web Development" },
    { id: 2, icon: "/icon/Group 17-1.png", title: "Software Development" },
    { id: 3, icon: "/icon/Group 20-1.png", title: "Android Development" },
    { id: 4, icon: "/icon/Layer 2-2.png", title: "Machine Learning" },
    { id: 5, icon: "/icon/Group 21.png", title: "Data Science" },
    { id: 6, icon: "/icon/Group-2.png", title: "Cyber Security" },
    { id: 7, icon: "/icon/Vector-4.png", title: "Java Programming" },
    { id: 8, icon: "/icon/Vector-5.png", title: "Python Programming" },
    { id: 9, icon: "/icon/Group-1.png", title: "UI/UX Design" },
    { id: 10, icon: "/icon/Page-1.png", title: "Artificial Intelligence" },
  ];

  const trainingPrograms: TrainingProgram[] = [
    {
      id: 1,
      title: "Web Development",
      icon: "/icon/Group.png",
      description: "Learn front-end and back-end coding skills to build functional websites.",
    },
    {
      id: 2,
      title: "Data Science",
      icon: "/icon/Vector-3.png",
      description: "Dive into artificial intelligence technologies, from machine learning to AI-driven solutions",
    },
    {
      id: 3,
      title: "Full Stack Development",
      icon: "/icon/Layer 2-1.png",
      description: "Comprehensive training in front-end and back-end for full web applications",
    },
  ];

  return (
    <div className="relative group py-6">
      <span className="text-lg group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Program We Offer
      </span>
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 ml-2 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-screen left-1/2 -translate-x-1/2 top-full border-b border-t border-[#8C52FF] bg-[#202020] hidden group-hover:block hover:block text-[#bbbb]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            Program We Offer
          </h2>
          <div className="flex justify-start w-full">
          <div className=" w-1/3 pe-16">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Internship Packages
              </h3>
              {internshipPackages.map((item) => (
                <div key={item.id} className="mb-6 group/item cursor-pointer">
                  <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors flex items-center gap-3">
                    <img className="w-6 h-6" src={item.icon} alt={item.title} />
                    {item.title}
                  </h2>
                  <p className="text-sm ml-9 mt-2 leading-relaxed max-w-md">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Internship Domains
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {internshipDomains.map((item) => (
                  <div key={item.id} className="group/item cursor-pointer">
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors flex items-center gap-3">
                      <img className="w-6 h-6" src={item.icon} alt={item.title} />
                      {item.title}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Trainings & Learning Programs
              </h3>
              <div className="space-y-6">
                {trainingPrograms.map((item) => (
                  <div key={item.id} className="group/item cursor-pointer">
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors flex items-center gap-3">
                      <img className="w-6 h-6" src={item.icon} alt={item.title} />
                      {item.title}
                    </h2>
                    <p className="text-sm ml-9 mt-2 leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar1;