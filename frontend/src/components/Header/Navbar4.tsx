import Link from "next/link";
import React from "react";
import Image from "next/image";

interface NavbarItem {
  label: string;
  link?: string;
}

const aboutUsItems: NavbarItem[] = [
  { label: "About ByteUprise", link: "/aboutByteUprise" },
  { label: "Why ByteUprise Internship", link: "/whyByteUpriseInternship" },
  { label: "Our Team", link: "/our-team" },
  { label: "Our Stats", link: "/our-stats" },
];

const teamItems: NavbarItem[] = [
  { label: "Team", link: "/team" },
  { label: "Culture", link: "/culture" },
];

const Navbar4: React.FC = () => {
  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Who We Are
      </span>
      <Image
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="Expand Arrow"
        width={24}
        height={24}
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[70vh] border-b border-t border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block text-[#bbbb] px-4 md:px-12">
        <Link href="/who-we-are">
          <h2 className="py-5 font-bold text-2xl md:text-3xl text-[#8C52FF] cursor-pointer">
            Who We Are
          </h2>
        </Link>

        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          {/* About Us Section */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">About Us</h3>
            {aboutUsItems.map((item, index) => (
              <div key={index} className="mb-2">
                {item.link ? (
                  <Link href={item.link}>
                    <a className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer">
                      {item.label}
                    </a>
                  </Link>
                ) : (
                  <span className="text-[1.25rem] md:text-2xl text-gray-400">
                    {item.label}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Team Section */}
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">Team</h3>
            {teamItems.map((item, index) => (
              <div key={index} className="mb-2">
                {item.link ? (
                  <Link href={item.link}>
                    <a className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer">
                      {item.label}
                    </a>
                  </Link>
                ) : (
                  <span className="text-[1.25rem] md:text-2xl text-gray-400">
                    {item.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar4;
