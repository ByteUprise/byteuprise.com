import React from 'react';

interface NavSection {
  title: string;
  items: string[];
}

const navSections: NavSection[] = [
  {
    title: "Search for jobs",
    items: [""]
  },
  {
    title: "life at byteuprise",
    items: [
      "Your Journey Here",
      "Perks & Benefits",
      "Our Community",
      "Work Culture",
      "Careers Insights"
    ]
  },
  {
    title: "jobs and internships",
    items: [
      "Paid Internship",
      "Stipend Internship",
      "Free Internship"
    ]
  }
];

const Navbar5: React.FC = () => {
  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Careers
      </span>{" "}
      <img
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[70vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-white">
          Who We Are
        </h2>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          {navSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="w-full md:w-1/3 pe-4 md:pe-16">
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                {section.title}
              </h3>
              {section.items.map((item, index) => (
                <h2
                  key={`${sectionIndex}-${index}`}
                  className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer mb-2"
                >
                  {item}
                </h2>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar5;