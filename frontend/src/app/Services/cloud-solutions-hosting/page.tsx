"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const CloudSolutionHostingPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div className=" mx-auto px-4  bg-black text-white relative">
        <div className="flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top mt-16">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Cloud Solutions & Hosting
            </h1>
            <p className="mt-4 mb-4  lg:text-[24px] md:text-[24px] text-[16px]   text-gray-300">
              Elevate your business with our cutting-edge cloud solutions and
              hosting services. <br /> Achieve unparalleled scalability,
              flexibility, and security <br /> with our state-of-the-art cloud
              infrastructure.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/cloudhost.png"
                alt="Custom Software Development"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="lg:text-[60px] md:text-[50px] text-[32px] font-bold text-white">
            Empowering Your Cloud Strategy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/cloud-database.png"
                  alt="Cloud Infrastructure Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Scalable Cloud Infrastructure
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Utilize scalable cloud infrastructure to enhance performance and
                adapt to your business growth.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/technical-service.png"
                  alt="Managed Hosting Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Tailored Managed Hosting
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Experience customized hosting solutions that ensure reliability
                and security for your business.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/security.png"
                  alt="Security & Compliance Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Advanced Security & Compliance
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Safeguard your data with cutting-edge security protocols and
                compliance with industry standards.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/customer-service.png"
                  alt="24/7 Support Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Comprehensive 24/7 Support
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Benefit from round-the-clock support to keep your cloud services
                running smoothly and efficiently.
              </p>
            </div>
          </div>
        </div>
        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5">
            Elevate Your IT Infrastructure
          </h3>
          <p className="text-gray-200 mt-2 py-5 md:text-2xl text-[16px]">
            Collaborate with us for cutting-edge cloud solutions that enhance
            scalability and operational efficiency.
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
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Serving Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px] ">
            Our cloud solutions cater to a wide range of industries.
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px]  mt-1 py-2">
            Trust our expertise to enhance your IT infrastructure and business
            operations.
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
                    className=" mr-2"
                  />
                  E-commerce
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>
                  Boost your online store&apos;s performance with scalable cloud
                  hosting solutions.
                </p>
                <p>
                  Our services include secure hosting, data management, and
                  performance optimization.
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
                    className="mr-2"
                  />
                  Healthcare
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700">
                <p>
                  Enhance patient care with reliable and secure cloud solutions.
                </p>
                <p>
                  We offer specialized cloud services tailored for healthcare
                  providers.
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
                  Empower educational institutions with cloud-based learning
                  platforms.
                </p>
                <p>
                  Our expertise includes cloud hosting, data security, and
                  collaboration tools.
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
                <p>Custom cloud solutions to meet diverse business needs.</p>
                <p>
                  From finance to hospitality, we design strategies that cater
                  to specific industry challenges, ensuring maximum efficiency
                  and security.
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

export default CloudSolutionHostingPage;