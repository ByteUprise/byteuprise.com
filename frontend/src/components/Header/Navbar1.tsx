import { FC } from "react";
import Link from "next/link";
import Image from "next/image";

interface InternshipPackage {
  id: number;
  title: string;
  icon: string;
  description: string;
  link: string;
}

interface InternshipDomain {
  id: number;
  icon: string;
  title: string;
  link: string;
}

interface TrainingProgram {
  id: number;
  title: string;
  icon: string;
  description: string;
  link: string;
}

const Navbar1: FC = () => {
  const internshipPackages: InternshipPackage[] = [
    {
      id: 1,
      title: "Essential Plan",
      icon: "/images/Group.png",
      description:
        "A short-term program ideal for gaining basic exposure and hands-on experience in specific domains",
      link: "/Plans/EssentialPlan",
    },
    {
      id: 2,
      title: "Growth Plan",
      icon: "/images/Group 16.png",
      description:
        "A medium-term internship offering a more in-depth learning experience, including real-world projects.",
      link: "/Plans/GrowthPlan",
    },
    {
      id: 3,
      title: "Mastery Plan",
      icon: "/images/Vector1.png",
      description:
        "A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship",
      link: "/Plans/MasteryPlan",
    },
  ];

  const internshipDomains: InternshipDomain[] = [
    {
      id: 1,
      icon: "/images/Group (1).png",
      title: "Web Development",
      link: "/InternshipDomain/WebDevelopment",
    },
    {
      id: 2,
      icon: "/images/Group 17.png",
      title: "Software Development",
      link: "/InternshipDomain/SoftwareDevelopment",
    },
    {
      id: 3,
      icon: "/images/Group 20.png",
      title: "Android Development",
      link: "/InternshipDomain/AndroidDevelopment",
    },
    {
      id: 4,
      icon: "/images/Layer 2.png",
      title: "Machine Learning",
      link: "/InternshipDomain/MachineLearning",
    },
    {
      id: 5,
      icon: "/images/Group 21.png",
      title: "Data Science",
      link: "/InternshipDomain/DataScience",
    },
    {
      id: 6,
      icon: "/images/Group (2).png",
      title: "Cyber Security",
      link: "/InternshipDomain/CyberSecurity",
    },
    {
      id: 7,
      icon: "/images/Vector4.png",
      title: "Java Programming",
      link: "/InternshipDomain/javaProgramming",
    },
    {
      id: 8,
      icon: "/images/Vector5.png",
      title: "Python Programming",
      link: "/InternshipDomain/PythonProgramming",
    },
    {
      id: 9,
      icon: "/images/Group (3).png",
      title: "UI/UX Design",
      link: "/InternshipDomain/UIUX-design",
    },
    {
      id: 10,
      icon: "/images/Page-1.png",
      title: "Artificial Intelligence",
      link: "/InternshipDomain/AI",
    },
  ];

  const trainingPrograms: TrainingProgram[] = [
    {
      id: 1,
      title: "Web Development",
      icon: "/images/Group (1).png",
      description:
        "Learn front-end and back-end coding skills to build functional websites.",
      link: "/TrainingPrograms/WebDevelopment",
    },
    {
      id: 2,
      title: "Data Science",
      icon: "/images/Vector2.png",
      description:
        "Dive into artificial intelligence technologies, from machine learning to AI-driven solutions",
      link: "/TrainingPrograms/DataScienceAndAi",
    },
    {
      id: 3,
      title: "Full Stack Development",
      icon: "/images/Layer 2 (1).png",
      description:
        "Comprehensive training in front-end and back-end for full web applications",
      link: "/TrainingPrograms/FullStackDevelopment",
    },
  ];

  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Programs We Offer
      </span>{" "}
      <Image
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="Expand"
        width={25}
        height={25}
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[90vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-white">
          Programs We Offer
        </h2>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          {/* Internship Packages */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <Link href="">
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Internship Packages
              </h3>
            </Link>
            {internshipPackages.map((item) => (
              <div key={item.id} className="cursor-pointer mb-4">
                <Link href={item.link}>
                  <div className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                    <Image
                      width={25}
                      height={25}
                      src={item.icon}
                      alt={`Icon for ${item.title}`}
                    />
                    {item.title}
                    <div
                      className={`rounded-2xl text-black text-[14px] m-2 mb-2 text-center font-s h-[20px] flex items-center justify-center w-[80px] mt-2 ${
                        item.id === 1
                          ? "bg-yellow-400"
                          : item.id === 2
                          ? "bg-pink-400"
                          : "bg-green-400"
                      }`}
                    >
                      {item.id === 1
                        ? "1 Month"
                        : item.id === 2
                        ? "3 Months"
                        : "6 Months"}
                    </div>
                  </div>
                </Link>
                <p className="roboto-regular text-[10px] md:text-[11px] ps-7 pb-2 leading-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Internship Domains */}
          <div className="w-full md:w-fit pe-4 md:pe-16">
            <Link href="/InternshipDomain">
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Internship Domains
              </h3>
            </Link>
            <div>
              {internshipDomains.map((item) => (
                <div key={item.id} className="cursor-pointer pb-3">
                  <Link href={item.link}>
                    <div className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                      <Image
                        width={25}
                        height={25}
                        src={item.icon}
                        alt={`Icon for ${item.title}`}
                      />
                      {item.title}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Training Programs */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <Link href="/TrainingPrograms">
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Trainings & Learning Programs
              </h3>
            </Link>
            <div className="text-start">
              {trainingPrograms.map((item) => (
                <div key={item.id} className="cursor-pointer mb-4">
                  <Link href={item.link}>
                    <div className="text-[1.25rem] md:text-[1.5rem] flex items-center gap-2 hover:text-[#8C52FF]">
                      <Image
                        width={25}
                        height={25}
                        src={item.icon}
                        alt={`Icon for ${item.title}`}
                      />
                      {item.title}
                    </div>
                  </Link>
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
