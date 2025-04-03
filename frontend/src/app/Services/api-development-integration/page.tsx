"use client";

import React from "react";
// import Image from "next/image";
import Footer from "@/components/footer";
import Link from "next/link"; 
import Header from "@/components/Header/Header";
import Image from "next/image";

const ApiDevelopmentIntegrationPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
    
         <div className=" mx-auto px-4  bg-black text-white relative">
                 <div className="flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
                                          {/* Left Side: Text Content */}
                                          <div className="md:w-1/2 text-center md:text-left text-top mt-16 md:mt-0">
                                            <h1 className="text-[32px] md:text-7xl font-bold mb-8">
                                            API Development & Integration
                                            </h1>
                                            <p className="mt-4 mb-4 md:text-2xl text-[16px] text-gray-300">
                                            Unlock the potential of your business with our comprehensive API development and integration services. <br /> Seamlessly connect your applications and enhance functionality <br /> with our tailored API solutions.
                                            </p>
                                          </div>
                                
                                          {/* Right Side: Image Placeholder */}
                                          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
                                            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
                                              {/* Replace the div below with your actual image */}
                                              <Image
                                                src="/images/api-removebg-preview.png"
                                                alt="Custom Software Development"
                                                width={700}
                                                height={700}
                                                className="object-cover rounded-lg"
                                              />
                                            </div>
                                          </div>
                                        </div>
        

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="md:text-5xl text-[32px] font-bold text-white">Enhancing Your API Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/creativity.png"
                  alt="API Design Icon"
                  width={96}
                  height={96}
                  className=" mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px]  font-bold text-black">Custom API Design</h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Develop custom APIs to streamline operations. For example, create a RESTful API to automate order processing in e-commerce.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/integration.png"
                  alt="API Integration Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px]  font-bold text-black">Seamless Integration</h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Integrate third-party APIs like payment gateways or social media logins to enhance user experience and functionality.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/robustness.png"
                  alt="API Security Icon"
                  width={96}
                  height={96}
                  className=" mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px]  font-bold text-black">Robust Security</h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Implement OAuth2.0 and JWT for secure API authentication, ensuring data protection and compliance.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/24_hours.png"
                  alt="API Support Icon"
                  width={96}
                  height={96}
                  className=" mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px]  font-bold text-black">24/7 API Support</h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Get round-the-clock support for API maintenance and troubleshooting to ensure uninterrupted service.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5">Transform Your Digital Ecosystem</h3>
          <p className="text-gray-200 mt-2 py-5 md:text-2xl text-[16px]">
            Partner with us for innovative API solutions that drive business growth and efficiency.
          </p>
          <Link href="/letsConnect">
          <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
            <span className="relative z-10">Read More</span>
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
          {/* Add this style block */}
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
          <h2 className="text-center md:text-5xl text-[32px] font-bold py-4">Serving Every Industry</h2>
          <p className="text-center text-gray-200 mt-2 py-2 md:text-2xl text-[16px]">
            Our API solutions cater to a wide range of industries.
          </p>
          <p className="text-center text-gray-300 md:text-lg text-[16px] mt-1 py-2">
            Trust our expertise to enhance your digital infrastructure and business operations.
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
                <p>Enhance your online store&apos;s capabilities with custom API integrations.</p>
                <p>
                  For example, integrate APIs for real-time inventory updates and personalized customer experiences.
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
                <p>Improve patient care with integrated healthcare APIs.</p>
                <p>
                  Implement APIs for electronic health records (EHR) integration and telemedicine services.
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
                  Empower educational institutions with API-driven learning platforms.
                </p>
                <p>
                  Use APIs to integrate learning management systems (LMS) and enhance student engagement.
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
                    className=" mr-2"
                  />
                  Other Industries
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>Custom API solutions to meet diverse business needs.</p>
                <p>
                  From finance to hospitality, we design strategies that cater to specific industry challenges, ensuring maximum efficiency and security.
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

export default ApiDevelopmentIntegrationPage;