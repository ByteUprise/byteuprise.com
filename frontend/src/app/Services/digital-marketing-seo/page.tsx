"use client";

import React from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const DigitalMarketingSEOPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 bg-black text-white relative">
        {/* GIF Section */}
        <div className="relative w-full">
          <Image
            src="/images/cube-14564.gif"
            alt="Digital Marketing GIF"
            width={400}
            height={400}
            className="w-full "
          />
          {/* Text Section */}
          <div className="absolute inset-0 flex flex-col items-left justify-left text-left p-4">
            <h2 className="text-5xl font-bold mb-6">Digital Marketing & SEO</h2>
            <p className="text-lg leading-relaxed text-gray-300 max-w-3xl">
              Elevate your brand&apos;s online presence with <br /> strategic digital marketing and SEO <br /> solutions. Our services ensure <br /> maximum visibility and engagement <br /> across all digital platforms.
            </p>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8">
          <h2 className="text-2xl font-bold text-white">Optimizing Your Digital Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/master-plan.png"
                  alt="Strategy Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Strategic Planning</h3>
              <p className="text-gray-700 mt-2">
                Crafting tailored strategies to enhance your brand&apos;s digital footprint.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/browser.png"
                  alt="SEO Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">SEO Optimization</h3>
              <p className="text-gray-700 mt-2">
                Boosting your search engine rankings with proven SEO techniques.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/photo-video.png"
                  alt="Content Icon"
                  width={48}
                  height={48}
                  className=" mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Content Marketing</h3>
              <p className="text-gray-700 mt-2">
                Engaging content that resonates with your audience and drives conversions.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
              <div className="flex justify-center">
                <Image
                  src="/images/analyse.png"
                  alt="Analytics Icon"
                  width={48}
                  height={48}
                  className="mb-4"
                />
              </div>
              <h3 className="text-lg font-bold text-black">Analytics & Reporting</h3>
              <p className="text-gray-700 mt-2">
                Data-driven insights to measure success and refine strategies.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-purple-600 text-center py-8 rounded-xl flex flex-col items-center">
          <h3 className="text-3xl font-bold py-5">Transform Your Digital Presence</h3>
          <p className="text-gray-200 mt-2 py-5">
            Partner with us for innovative digital marketing solutions that deliver results.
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
            Our digital marketing expertise spans across various industries.
          </p>
          <p className="text-center text-gray-300 text-md mt-1 py-2">
            Trust our strategies to enhance your brand&apos;s digital impact and reach.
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
                    className="mr-2"
                  />
                  E-commerce
                </div>
                <span className=" text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 ">
                <p>Boost your online store&apos;s visibility and sales with targeted marketing strategies.</p>
                <p>
                  Our services include SEO, PPC, and social media marketing to drive traffic and conversions.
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
                <p>Enhance patient engagement and brand awareness in the healthcare sector.</p>
                <p>
                  We offer specialized digital marketing solutions tailored for healthcare providers.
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
                  Drive enrollment and engagement with our education-focused marketing strategies.
                </p>
                <p>
                  Our expertise includes SEO, content marketing, and social media campaigns for educational institutions.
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
                <p>Custom digital marketing solutions to meet diverse business needs.</p>
                <p>
                  From finance to hospitality, we design strategies that cater to specific industry challenges, ensuring maximum efficiency and user engagement.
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