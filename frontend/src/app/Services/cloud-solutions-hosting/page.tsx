"use client";

import React from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const CloudSolutionHostingPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 bg-black text-white relative">
        {/* GIF Section */}
        <div className="relative w-full">
          <Image
            src="/images/cloudhost.png"
            alt="Cloud Solutions GIF"
            width={400}
            height={400}
            className="w-full"
          />
          {/* Text Section */}
          <div className="absolute inset-0 flex flex-col items-left justify-left text-left p-4">
            <h2 className="text-5xl font-bold mb-6">Cloud Solutions & Hosting</h2>
            <p className="text-lg leading-relaxed text-gray-300 max-w-3xl">
              Elevate your business with our cutting-edge cloud solutions and hosting services. <br /> Achieve unparalleled scalability, flexibility, and security <br /> with our state-of-the-art cloud infrastructure.
            </p>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8">
          <h2 className="text-2xl font-bold text-white">Empowering Your Cloud Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/cloud-database.png"
                  alt="Cloud Computing Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Cloud Infrastructure</h3>
              <p className="text-gray-700 mt-2">
                Leverage robust cloud infrastructure for seamless scalability and performance.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/technical-service.png"
                  alt="Hosting Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Managed Hosting</h3>
              <p className="text-gray-700 mt-2">
                Experience reliable and secure hosting solutions tailored to your business needs.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/security.png"
                  alt="Security Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Security & Compliance</h3>
              <p className="text-gray-700 mt-2">
                Protect your data with top-tier security measures and compliance standards.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/customer-service.png"
                  alt="Support Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">24/7 Support</h3>
              <p className="text-gray-700 mt-2">
                Access round-the-clock support to ensure your cloud services run smoothly.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-purple-600 text-center py-8 rounded-xl flex flex-col items-center">
          <h3 className="text-3xl font-bold py-5">Transform Your IT Infrastructure</h3>
          <p className="text-gray-200 mt-2 py-5">
            Partner with us for innovative cloud solutions that drive business growth and efficiency.
          </p>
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
        <div className="mt-16 bg-black text-white py-8">
          <h2 className="text-center text-4xl font-bold py-4">Serving Every Industry</h2>
          <p className="text-center text-gray-200 mt-2 py-2 text-lg">
            Our cloud solutions cater to a wide range of industries.
          </p>
          <p className="text-center text-gray-300 text-md mt-1 py-2">
            Trust our expertise to enhance your IT infrastructure and business operations.
          </p>
          <div className="mt-8 space-y-4">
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
                <p>Boost your online store&apos;s performance with scalable cloud hosting solutions.</p>
                <p>
                  Our services include secure hosting, data management, and performance optimization.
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
                <p>Enhance patient care with reliable and secure cloud solutions.</p>
                <p>
                  We offer specialized cloud services tailored for healthcare providers.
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
                  Empower educational institutions with cloud-based learning platforms.
                </p>
                <p>
                  Our expertise includes cloud hosting, data security, and collaboration tools.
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

export default CloudSolutionHostingPage;