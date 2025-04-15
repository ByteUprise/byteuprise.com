"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link"; 
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const CustomSoftwareDevelopmentPage: React.FC = () => {

      // State to keep track of the currently open dropdown
      const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    
      const handleDropdownToggle = (id: string) => {
        // Toggle the dropdown by setting it to open if it's not already open
        // Otherwise, close it
        setOpenDropdown(openDropdown === id ? null : id);
        };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      <div className="bg-black text-white font-sans">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top mt-16 md:mt-36 p-8 ">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Custom Software Development
            </h1>
            <p className="mt-4 mb-4 md:text-2xl lg:text-[24px] md:text-[24px] text-[16px] text-gray-300">
              Custom software solutions crafted to fit your unique business
              requirements.We specialize in creating scalable, secure, and
              high-performing software to accelerate your business growth and
              success.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/pygif.gif"
                alt="Custom Software Development"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="lg:text-[60px] md:text-[50px] text-[32px] p-5 mb-16 font-bold text-white">
            Transforming Ideas into Impactful Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg1.png"
                  alt="Planning and Strategy Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Comprehensive Planning
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We start with in-depth analysis and strategic planning to align
                your software with business objectives and market demands.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg2.png"
                  alt="Design and Prototyping Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Innovative Design
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Our designers create user-friendly interfaces and prototypes
                that enhance user engagement and visual appeal.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg3.png"
                  alt="Development and Implementation Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Robust Development
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Our developers build scalable, secure software solutions that
                bring your vision to life and drive business growth.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg4.png"
                  alt="Testing and Quality Assurance Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Quality Assurance
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                We conduct thorough testing to ensure your software is reliable,
                efficient, and ready for deployment.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-5xl text-[32px] font-bold py-5 mb-[-4]">
            Your Vision, Our Expertise
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            We deliver tailor-made software solutions that drive growth and
            innovation for your business.
          </p>
          <Link href="/letsConnect">
            <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] :bg-transparent :border-white -all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
              <span className="relative z-10 mr-6">Get Started</span>
              <svg
                width="30"
                height="20"
                xmlns="http://www.w3.org/2000/svg"
                fillRule="evenodd"
                clipRule="evenodd"
                className="mr-3 absolute right-0 translate-x-[0%] transition-transform duration-700 ease-in-out"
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
        <div className="mt-16 bg-black text-white px-[20px] md:px-[105px] py-8 mb-16">
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Serving Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px]">
            We have successfully delivered custom software solutions across
            multiple industries.
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px] mt-1 py-2">
            Trust our development process and expertise to transform your ideas
            into impactful software solutions.
          </p>
          <div className="space-y-8 py-4 md:py-32 gap-8">
            {/* Supply Chain */}
            <div
              className={`group bg-white p-4 rounded-xl text-black transition-all duration-300 ${
                openDropdown === "supply-chain" ? "bg-gray-100" : ""
              }`}
            >
              <summary
                className="cursor-pointer text-lg font-semibold flex items-center justify-between"
                onClick={() => handleDropdownToggle("supply-chain")}
              >
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxSupplyChain.png"
                    alt="Supply Chain Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Supply Chain
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div
                className={`mt-4 text-black ml-16 ${
                  openDropdown === "supply-chain" ? "block" : "hidden"
                }`}
              >
                <p>
                  We build custom software solutions that optimize operations,
                  reduce inefficiencies, and enhance communication across your
                  supply chain network.
                </p>
              </div>
            </div>

            {/* On-Demand */}
            <div
              className={`group bg-white p-4 rounded-xl text-black transition-all duration-300 ${
                openDropdown === "on-demand" ? "bg-gray-100" : ""
              }`}
            >
              <summary
                className="cursor-pointer text-lg font-semibold flex items-center justify-between"
                onClick={() => handleDropdownToggle("on-demand")}
              >
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxOnDemand.png"
                    alt="On-Demand Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    On-Demand
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div
                className={`mt-4 text-black ml-16 ${
                  openDropdown === "on-demand" ? "block" : "hidden"
                }`}
              >
                <p>
                  From rapid prototyping to full-scale deployment, we provide
                  on-demand custom software development solutions that fit your
                  business needs.
                </p>
              </div>
            </div>

            {/* Conglomerate */}
            <div
              className={`group bg-white p-4 rounded-xl text-black transition-all duration-300 ${
                openDropdown === "conglomerate" ? "bg-gray-100" : ""
              }`}
            >
              <summary
                className="cursor-pointer text-lg font-semibold flex items-center justify-between"
                onClick={() => handleDropdownToggle("conglomerate")}
              >
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxConglomerate.png"
                    alt="Conglomerate Icon"
                    width={32}
                    height={32}
                    className="mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Conglomerate
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div
                className={`mt-4 text-black ml-16 ${
                  openDropdown === "conglomerate" ? "block" : "hidden"
                }`}
              >
                <p>
                  Custom software solutions to manage complex conglomerates,
                  streamline operations, and provide robust data analysis for
                  improved decision-making.
                </p>
              </div>
            </div>

            {/* Other Industries */}
            <div
              className={`group bg-white p-4 rounded-xl text-black transition-all duration-300 ${
                openDropdown === "other-industries" ? "bg-gray-100" : ""
              }`}
            >
              <summary
                className="cursor-pointer text-lg font-semibold flex items-center justify-between"
                onClick={() => handleDropdownToggle("other-industries")}
              >
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxOtherIndustries.png"
                    alt="Other Industries Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Other Industries
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div
                className={`mt-4 text-black ml-16 ${
                  openDropdown === "other-industries" ? "block" : "hidden"
                }`}
              >
                <p>
                  Regardless of your industry, we are equipped to deliver
                  high-quality, custom software solutions tailored to your
                  needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CustomSoftwareDevelopmentPage;
