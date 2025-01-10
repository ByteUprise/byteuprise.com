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
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Program We Offer
      </span>{" "}
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute max-w-screen overflow-x-hidden min-h-[80vh] left-0 top-[100%] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-12">
        <h2 className="py-5 font-bold text-3xl text-white">
          Program We Offer
        </h2>
        <div className="flex justify-start w-full">
          <div className="w-1/3 pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Internship Packages
            </h3>
            {internshipPackages.map((item) => (
              <div key={item.id} className="cursor-pointer">
                <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                  <span className="inline-block">
                    <img className="w-4" src={item.icon} alt={item.title} />
                  </span>{" "}
                  {item.title}
                </h2>
                <p className="roboto-regular text-[11px] ps-7 pb-2 leading-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="w-fit pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Internship Domains
            </h3>
            <div>
              {internshipDomains.map((item) => (
                <div key={item.id} className="cursor-pointer pb-3">
                  <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                    <span className="inline-block">
                      <img className="w-4" src={item.icon} alt={item.title} />
                    </span>{" "}
                    {item.title}
                  </h2>
                </div>
              ))}
            </div>
          </div>
          <div className="w-1/3 pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
              Trainings & Learning Programs
            </h3>
            <div className="text-start">
              {trainingPrograms.map((item) => (
                <div key={item.id} className="cursor-pointer">
                  <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                    <span className="inline-block">
                      <img className="w-4" src={item.icon} alt={item.title} />
                    </span>{" "}
                    <span>{item.title}</span>
                  </h2>
                  <p className="roboto-regular text-[11px] pb-2 ps-5">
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