 import React from "react";
import Image from "next/image";


export const navSections= [
  {
    title: "Search for jobs",
    items: [
      { label: "Search Jobs", link: "/Careers/SearchJob" }, // Example link
    ],
  },
  {
    title: "Life at ByteUprise",
    items: [
      { label: "Your Journey Here", link: "/Careers/YourJourney" },
      { label: "Perks & Benefits", link: "/Careers/PerksBenefits" },
      { label: "Our Community", link: "/Careers/Community" },
      { label: "Work Culture", link: "/Careers/WorkCulture" },
      { label: "Careers Insights", link: "/Careers/careers-insights" },
    ],
  },
  {
    title: "Jobs and Internships",
    items: [
      { label: "Paid Internship", link: "/Careers/paid-internship" },
      { label: "Stipend Internship", link: "/Careers/Stipend-Internship" },
      { label: "Free Internship", link: "/Careers/Free-Internship" },
    ],
  },
];

const Navbar5: React.FC = () => {
  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] text-white tracking-[-0.23px] cursor-pointer">
        Careers
      </span>{" "}
      <Image
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="img"
        width={24}
        height={24}
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[70vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
       <a href="/Careers">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-[#8C52FF]">
          Careers
        </h2>
        </a>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          {navSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="w-full md:w-1/3 pe-4 md:pe-16">
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                {section.title}
              </h3>
              {section.items.map((item, index) => (
                <div key={`${sectionIndex}-${index}`} className="mb-2">
                  <a
                    href={item.link}
                    className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer"
                  >
                    {item.label}
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar5;
