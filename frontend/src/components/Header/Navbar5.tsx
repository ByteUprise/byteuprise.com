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
    <div className="relative group py-6">
      <span className="text-lg group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Careers
      </span>
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 ml-2 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-screen left-1/2 -translate-x-1/2 top-full border-b border-t border-[#8C52FF] bg-[#202020] hidden group-hover:block hover:block text-[#bbbb]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            Careers
          </h2>
          <div className="flex gap-12">
            {navSections.map((section, sectionIndex) => (
              <div 
                key={sectionIndex} 
                className={`flex-1 ${section.items[0] === "" ? "max-w-xs" : ""}`}
              >
                <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                  {section.title}
                </h3>
                <div className="space-y-4">
                  {section.items.map((item, index) => (
                    item && (
                      <div
                        key={`${sectionIndex}-${index}`}
                        className="group/item cursor-pointer"
                      >
                        <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors">
                          {item}
                        </h2>
                      </div>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar5;