import React from 'react';

interface NavbarItem {
  label: string;
  link?: string;
}

const aboutUsItems: NavbarItem[] = [
  { label: "About ByteUprise" },
  { label: "Why ByteUprise Internship" },
  { label: "Our Team" },
  { label: "Our Stats" }
];

const teamItems: NavbarItem[] = [
  { label: "Team" },
  { label: "Culture" }
];

const Navbar4: React.FC = () => {
  return (
    <div className="relative group py-6">
      <span className="text-lg group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Who We Are
      </span>
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 ml-2 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-screen left-1/2 -translate-x-1/2 top-full border-b border-t border-[#8C52FF] bg-[#202020] hidden group-hover:block hover:block text-[#bbbb]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            Who We Are
          </h2>
          <div className="flex gap-16">
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                About Us
              </h3>
              <div className="space-y-4">
                {aboutUsItems.map((item, index) => (
                  <div
                    key={index}
                    className="group/item cursor-pointer"
                  >
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors">
                      {item.label}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Team
              </h3>
              <div className="space-y-4">
                {teamItems.map((item, index) => (
                  <div
                    key={index}
                    className="group/item cursor-pointer"
                  >
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors">
                      {item.label}
                    </h2>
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

export default Navbar4;