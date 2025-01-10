import { FC } from 'react';

interface WebPackage {
  id: number;
  title: string;
  icon: string;
  description: string;
}

interface Service {
  id: number;
  icon: string;
  title: string;
}

const Navbar2: FC = () => {
  const webPackages: WebPackage[] = [
    {
      id: 1,
      title: "Starter Web Package",
      icon: "/icon/Group 18.png",
      description: "Ideal for small businesses with custom homepages, SEO, and mobile design.",
    },
    {
      id: 2, 
      title: "Business Web Package",
      icon: "/icon/Vector-2.png",
      description: "Comprehensive site for growing business: multi-pages, SEO, analytics, and lead forms.",
    },
    {
      id: 3,
      title: "Enterprise Web Package", 
      icon: "/icon/Group 19.png",
      description: "Scalable solution for large organizations custom design, APIs, e-commerce, SEO, security.",
    },
  ];

  const services1: Service[] = [
    { id: 1, icon: "/icon/Group-1.png", title: "UI/UX Design" },
    { id: 2, icon: "/icon/Group.png", title: "Web Application Development" },
    { id: 3, icon: "/icon/Group 20-1.png", title: "Mobile Application Development" },
    { id: 4, icon: "/icon/34 ecommerce 2.png", title: "E-Commerce Solutions" },
    { id: 5, icon: "/icon/Group 17-1.png", title: "Custom Software Development" },
    { id: 6, icon: "/icon/Group 24.png", title: "Digital Marketing & SEO" },
    { id: 7, icon: "/icon/Layer 2.png", title: "DevOPs Services" },
    { id: 8, icon: "/icon/Vector-1.png", title: "Cloud Solutions & Hosting" },
  ];

  const services2: Service[] = [
    { id: 1, icon: "/icon/Group.png", title: "API Development & Integration" },
    { id: 2, icon: "/icon/Group-2.png", title: "Cybersecurity Services" },
    { id: 3, icon: "/icon/Vector-3.png", title: "Data Analytics & Power BI" },
    { id: 4, icon: "/icon/Layer 2-2.png", title: "Machine Learning & AI Solutions" },
    { id: 5, icon: "/icon/Group 21.png", title: "Blockchain Development" },
    { id: 6, icon: "/icon/Group-2.png", title: "IT Support & Maintenance" },
    { id: 7, icon: "/icon/Vector-4.png", title: "Consulting Services" },
    { id: 8, icon: "/icon/Vector-5.png", title: "Cloud Solutions & Hosting" },
  ];

  return (
    <div className="relative group py-6">
      <span className="text-lg group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Services We Provide
      </span>
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 ml-2 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-screen left-1/2 -translate-x-1/2 top-full border-b border-t border-[#8C52FF] bg-[#202020] hidden group-hover:block hover:block text-[#bbbb]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            Services We Provide
          </h2>
          <div className="flex justify-between gap-12">
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Website Development Package
              </h3>
              {webPackages.map((item) => (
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
                Services
              </h3>
              <div className="grid gap-4">
                {services1.map((item) => (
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
                Services
              </h3>
              <div className="grid gap-4">
                {services2.map((item) => (
                  <div key={item.id} className="group/item cursor-pointer">
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors flex items-center gap-3">
                      <img className="w-6 h-6" src={item.icon} alt={item.title} />
                      {item.title}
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

export default Navbar2;