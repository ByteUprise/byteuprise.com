"use client";

import React, { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const WebAppDevelopmentPage: React.FC = () => {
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
          <div className="md:w-1/2 text-center md:text-left text-top mt-16 md:mt-36 p-8">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Web Application Development
            </h1>
            <p className="mt-4 mb-4  text-justify md:text-2xl lg:text-[24px] md:text-[24px] text-[16px] text-gray-300">
              We build secure and delivers custom web application development
              solutions that are fast, secure, and scalable. Our expert
              developers use cutting-edge technologies to build responsive web
              apps tailored to your business needs. Whether you&apos;re a
              startup or an enterprise, we create user-friendly,
              high-performance applications that drive results. Partner with a
              trusted web app development company to turn your ideas into
              reality.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-2 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/aboutusimg2.gif"
                alt="Web App Development"
                width={700}
                height={700}
                className=" object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-6 bg-black py-8">
          <h2 className="lg:text-[60px] md:text-[50px] text-[32px] p-5 mb-16 font-bold text-white">
            Streamlining the Development Journey
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 px-[20px] md:px-[105px] py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg1.png"
                  alt="Planning and Research Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Planning and Research
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We begin by analyzing your goals and audience, conducting
                thorough research to set a strong project foundation.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg2.png"
                  alt="App Design Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Custom Web Application Design
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Our designs are intuitive and responsive, ensuring a seamless
                user experience on any device.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg3.png"
                  alt="Development Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Robust and Scalable Development
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We use cutting-edge technology to build fast, secure, and
                scalable web applications tailored to your needs.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg4.png"
                  alt="Testing and Support Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Quality Assurance and Ongoing Support
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                Our comprehensive testing ensures high performance, with ongoing
                support available post-launch.
              </p>
            </div>
          </div>
        </div>
        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-5xl text-[32px] font-bold py-5 mb-[-4]">
            Transform Your Business with Tailored Web Solutions
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            Our custom web development services deliver robust, scalable
            applications designed to enhance your business operations.
          </p>
          <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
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
        <div className="mt-16 bg-black text-white py-8 mb-16 px-[20px] md:px-[105px]">
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Serving Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px]">
            We have been successfully serving every industry
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px] mt-1 py-2">
            Leverage our expertise in developing custom web applications that
            transform businesses and engage users.
          </p>
          <div className="space-y-8  py-4 md:py-32 gap-8">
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
                    className="mr-2 ml-2"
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
                  Optimizing logistics and improving operational efficiency
                  through custom web applications designed for the supply chain
                  industry.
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
                  Delivering dynamic, real-time web applications for on-demand
                  services that can scale with your growing business.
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
                    className=" mr-2 ml-2"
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
                  Enhancing business processes and improving stakeholder
                  engagement with web applications tailored for large
                  organizations.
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
                  Whatever your industry, we have the experience and tools to
                  create web solutions that elevate your brand and engage your
                  users.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      <Footer />
    </div>
  );
};

export default WebAppDevelopmentPage;
