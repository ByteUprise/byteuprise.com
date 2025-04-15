"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const DigitalMarketingSEOPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div className=" mx-auto px-4 py-16 bg-black text-white relative ">
        <div className="flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top mt-16 md:mt-24">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px]
 font-bold mb-8">
              Digital Marketing & SEO
            </h1>
            <p className="mt-4 mb-4 lg:text-[24px] md:text-[24px] text-[16px]   text-gray-300">
              Elevate your brand&apos;s online presence with{" "}
              <br className="hidden md:block" /> strategic digital marketing and
              SEO <br className="hidden md:block" /> solutions. Our services
              ensure <br className="hidden md:block" /> maximum visibility and
              engagement <br className="hidden md:block" /> across all digital
              platforms.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/cube-14564.gif"
                alt="Custom Software Development"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className=" lg:text-[60px] md:text-[50px] text-[32px] font-bold text-white">
            Optimizing Your Digital Strategy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/master-plan.png"
                  alt="Strategy Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Strategic Planning
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Develop customized strategies to amplify your brand&apos;s online
                presence.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/browser.png"
                  alt="SEO Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                SEO Optimization
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Enhance your search visibility with effective SEO practices.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/photo-video.png"
                  alt="Content Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Content Marketing
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Create compelling content that engages and converts your
                audience.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/analyse.png"
                  alt="Analytics Icon"
                  width={96}
                  height={96}
                  className="mb-4"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Analytics & Reporting
              </h3>
              <p className="text-gray-700 mt-2 md:text-lg text-[16px]">
                Leverage data insights to track performance and optimize
                strategies.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-5xl text-[32px] font-bold py-5">
            Transform Your Digital Presence
          </h3>
          <p className="text-gray-200 mt-2 py-5 md:text-2xl text-[16px]">
            Partner with us for innovative digital marketing solutions that
            deliver results.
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
          <h2 className="text-center  lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Serving Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px]">
            Our digital marketing expertise spans across various industries.
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px] mt-1 py-2">
            Trust our strategies to enhance your brand&apos;s digital impact and
            reach.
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
                  Boost your online store&apos;s visibility and sales with
                  targeted marketing strategies.
                </p>
                <p>
                  Our services include SEO, PPC, and social media marketing to
                  drive traffic and conversions.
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
                  Enhance patient engagement and brand awareness in the
                  healthcare sector.
                </p>
                <p>
                  We offer specialized digital marketing solutions tailored for
                  healthcare providers.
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
                    className="mr-2"
                  />
                  Education
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>
                  Drive enrollment and engagement with our education-focused
                  marketing strategies.
                </p>
                <p>
                  Our expertise includes SEO, content marketing, and social
                  media campaigns for educational institutions.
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
                <p>
                  Custom digital marketing solutions to meet diverse business
                  needs.
                </p>
                <p>
                  From finance to hospitality, we design strategies that cater
                  to specific industry challenges, ensuring maximum efficiency
                  and user engagement.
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

export default DigitalMarketingSEOPage;