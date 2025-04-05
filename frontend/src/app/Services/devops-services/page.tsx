"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const DevOpsServicesPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div className=" mx-auto px-4 bg-black text-white relative">
        <div className="flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top mt-20 md:mt-0">
            <h1 className="text-[32px] md:text-7xl font-bold mb-8">
              DevOps Services
            </h1>
            <p className="mt-4 mb-4 md:text-2xl text-[16px] text-gray-300">
              Transform your IT operations with our comprehensive DevOps
              solutions. <br /> Enhance collaboration, automate processes,{" "}
              <br /> and accelerate your software delivery pipeline.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/devops.png"
                alt="Custom Software Development"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="md:text-5xl text-[32px] font-bold text-white">
            Optimizing Your DevOps Strategy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/marketing-automation.gif"
                  alt="Automation Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Streamline Automation
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Enhance efficiency and minimize errors by automating repetitive
                tasks and workflows.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/web.png"
                  alt="CI/CD Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                CI/CD Implementation
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Accelerate your release cycles with robust continuous
                integration and delivery pipelines.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/cloud-service.png"
                  alt="Cloud Services Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Cloud Integration
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Utilize cloud platforms for scalable, flexible, and
                cost-effective infrastructure solutions.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/monitoring.png"
                  alt="Monitoring Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Comprehensive Monitoring
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Gain real-time insights and ensure system reliability with
                advanced monitoring and logging.
              </p>
            </div>
          </div>
        </div>
        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5">
            Revolutionize Your IT Infrastructure
          </h3>
          <p className="text-gray-200 mt-2 py-5 md:text-2xl text-[16px]">
            Collaborate with us for cutting-edge DevOps solutions that boost
            productivity and foster innovation.
          </p>
          <Link href="/letsConnect">
            <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
              <span className="relative z-10">Learn More</span>
              <svg
                width="30"
                height="20"
                xmlns="http://www.w3.org/2000/svg"
                fillRule="evenodd"
                clipRule="evenodd"
                className="ml-3 absolute right-0 translate-x-[0%] transition-transform duration-700 ease-in-out"
              >
                <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z" />
              </svg>
            </button>
          </Link>
          <style jsx>{`
            .svg-animation {
              animation: move-svg 1.5s ease-in-out infinite;
            }

            @keyframes move-svg {
              0% {
                transform: translateX(0) scale(1);
                opacity: 1;
              }
              50% {
                transform: translateX(120%) scale(0.5);
                opacity: 0;
              }
              51% {
                transform: translateX(-120%) scale(0.5);
                opacity: 0;
              }
              100% {
                transform: translateX(0) scale(1);
                opacity: 1;
              }
            }

            button:hover svg {
              animation: move-svg 1.5s ease-in-out infinite;
            }
          `}</style>
        </div>
        {/* Serving Every Industry */}
        <div className="mt-16 bg-black text-white py-8 px-[20px] md:px-[105px]">
          <h2 className="text-center md:text-5xl font-bold  text-[32px] py-4">
            Serving Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 md:text-2xl text-[16px]">
            Our DevOps expertise spans across various industries.
          </p>
          <p className="text-center text-gray-300 md:text-lg text-[16px] mt-1 py-2">
            Trust our strategies to enhance your IT operations and delivery
            capabilities.
          </p>
          <div className="space-y-8 py-4 md:py-32 gap-8">
            {/* E-commerce */}
            <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/cart-shopping-fast.png"
                    alt="E-commerce Icon"
                    width={24}
                    height={24}
                    className="mr-2"
                  />
                  E-commerce
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>
                  Enhance your e-commerce platform&apos;s reliability and
                  scalability with DevOps practices.
                </p>
                <p>
                  Our services include cloud integration, automation, and
                  performance monitoring.
                </p>
              </div>
            </details>

            {/* Healthcare */}
            <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/doctor.png"
                    alt="Healthcare Icon"
                    width={24}
                    height={24}
                    className=" mr-2"
                  />
                  Healthcare
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700">
                <p>
                  Improve patient data management and application deployment in
                  healthcare.
                </p>
                <p>
                  We offer specialized DevOps solutions tailored for healthcare
                  IT systems.
                </p>
              </div>
            </details>

            {/* Education */}
            <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/graduation-cap.png"
                    alt="Education Icon"
                    width={24}
                    height={24}
                    className=" mr-2"
                  />
                  Education
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>
                  Enhance educational platforms with robust DevOps strategies.
                </p>
                <p>
                  Our expertise includes cloud services, automation, and
                  continuous delivery for educational institutions.
                </p>
              </div>
            </details>

            {/* Other Industries */}
            <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/menu-dots.png"
                    alt="Other Industries Icon"
                    width={24}
                    height={24}
                    className="mr-2"
                  />
                  Other Industries
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>Custom DevOps solutions to meet diverse business needs.</p>
                <p>
                  From finance to hospitality, we design strategies that cater
                  to specific industry challenges, ensuring maximum efficiency
                  and collaboration.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DevOpsServicesPage;