import Link from "next/link";
import { FC } from "react";
import Image from "next/image";

interface WebPackage {
  id: number;
  title: string;
  icon: string;
  description: string;
  link: string; // Added link property
}

interface Service {
  id: number;
  icon: string;
  title: string;
  link: string; // Added link property
}

const Navbar2: FC = () => {
  const webPackages: WebPackage[] = [
    {
      id: 1,
      title: "Starter Web Package",
      icon: "/images/Group 18.png",
      description:
        "Ideal for small businesses with custom homepages, SEO, and mobile design.",
      link: "/WebDevelopmentPackages/StarterWebPackage", // Link added
    },
    {
      id: 2,
      title: "Business Web Package",
      icon: "/images/Vector11.png",
      description:
        "Comprehensive site for growing business: multi-pages, SEO, analytics, and lead forms.",
      link: "/business-web-package", // Link added
    },
    {
      id: 3,
      title: "Enterprise Web Package",
      icon: "/images/Group 19.png",
      description:
        "Scalable solution for large organizations custom design, APIs, e-commerce, SEO, security.",
      link: "/enterprise-web-package", // Link added
    },
  ];

  const services1: Service[] = [
    {
      id: 1,
      icon: "/images/web development.png",
      title: "UI/UX Design",
      link: "/Services/ui-ux-design",
    },
    {
      id: 2,
      icon: "/images/Group (1).png",
      title: "Web Application Development",
      link: "/Services/web-application-development",
    },
    {
      id: 3,
      icon: "/images/Group 20 (1).png",
      title: "Mobile Application Development",
      link: "/Services/mobile-application-development",
    },
    {
      id: 4,
      icon: "/images/34 ecommerce 2.png",
      title: "E-Commerce Solutions",
      link: "/Services/e-commerce-solutions",
    },
    {
      id: 5,
      icon: "/images/Group 17 (1).png",
      title: "Custom Software Development",
      link: "/Services/custom-software-development",
    },
    {
      id: 6,
      icon: "/images/Group 24.png",
      title: "Digital Marketing & SEO",
      link: "/Services/digital-marketing-seo",
    },
    {
      id: 7,
      icon: "/images/Layer 2 (2).png",
      title: "DevOps Services",
      link: "/Services/devops-services",
    },
    {
      id: 8,
      icon: "/images/Vector (1).png",
      title: "Cloud Solutions & Hosting",
      link: "/Services/cloud-solutions-hosting",
    },
  ];

  const services2: Service[] = [
    {
      id: 1,
      icon: "/images/Vector (2).png",
      title: "API Development & Integration",
      link: "/Services/api-development-integration",
    },
    {
      id: 2,
      icon: "/images/Group (4).png",
      title: "Cybersecurity Services",
      link: "/Services/cybersecurity-services",
    },
    {
      id: 3,
      icon: "/images/Vector (3).png",
      title: "Data Analytics & Power BI",
      link: "/Services/data-analytics-power-bi",
    },
    {
      id: 4,
      icon: "/images/Layer 2.png",
      title: "Machine Learning & AI Solutions",
      link: "/Services/machine-learning-ai-solutions",
    },
    {
      id: 5,
      icon: "/images/blockchain_1_.png",
      title: "Blockchain Development",
      link: "/Services/blockchain-development",
    },
    {
      id: 6,
      icon: "/images/Page-1 (1).png",
      title: "IT Support & Maintenance",
      link: "/Services/it-support-maintenance",
    },
    {
      id: 7,
      icon: "/images/Vector (4).png",
      title: "Consulting Services",
      link: "/Services/consulting-services",
    },
  ];

  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Services We Provide
      </span>{" "}
      <Image
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="expand"
        width={10}
        height={10}
      
        
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[90vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-white">
          Services We Provide
        </h2>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <Link href={"/WebDevelopmentPackages"}>
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Website Development Package
              </h3>
            </Link>

            {webPackages.map((item) => (
              <a key={item.id} href={item.link} className="cursor-pointer mb-4">
                <h2 className="text-[1.25rem] mt-4 md:text-[1.5rem] hover:text-[#8C52FF] flex items-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={10}
                    height={10}
                  />
                  {item.title}
                </h2>
                <p className="roboto-regular text-[10px] md:text-[11px] ps-7 pb-2 leading-4">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
          <div className="w-full md:w-fit pe-4 md:pe-16">
            <Link href={"/Services"}>
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Services
              </h3>
            </Link>

            <div>
              {services1.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  className="cursor-pointer pb-3"
                >
                  <h2 className="text-[1.25rem] mt-4 md:text-[1.5rem] hover:text-[#8C52FF] flex items-center">
                    <Image
                      width={10}
                      height={10}
                      src={item.icon}
                      alt={item.title}
                    />
                    {item.title}
                  </h2>
                </a>
              ))}
            </div>
          </div>

          <div className="w-full md:w-fit pe-4 md:pe-16">
            <Link href={"/Services"}>
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Services
              </h3>
            </Link>

            <div>
              {services2.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  className="cursor-pointer pb-3"
                >
                  <h2 className="text-[1.25rem] mt-4 md:text-[1.5rem] hover:text-[#8C52FF] flex items-center">
                    <Image
                      width={10}
                      height={10}
                      src={item.icon}
                      alt={item.title}
                    />
                    {item.title}
                  </h2>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar2;
