"use client";

import React, { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const UIUXDesignPage: React.FC = () => {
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
        <div className=" flex flex-col md:flex-row items-center justify-between px-8">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top  mt-[-256] p-8 ">
            <h1 className="text-7xl font-bold mb-8">
              UI/UX Design                    </h1>
            <p className="mt-4 mb-4 text-2xl text-gray-300">
              Shaping your ideas and molding them to look <br /> effectively appealing
              and easy to navigate <br /> for your users. Our UI/UX design and <br />
              development services strike the perfect <br /> balance between creative
              virtualization <br /> and disciplined composition.                    </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="w-[860px] h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/images/uiuxcube.gif"
                alt="Image 2"
                width={700}
                height={700}
                className=" object-cover rounded-lg"
              />
            </div>
          </div>
        </div>



        <div className="text-center mt-16 bg-black py-8">
          <h2 className="text-5xl p-5 mb-16 font-bold text-white">Streamlining the Development Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 p-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl transition duration-500 hover:bg-gradient-to-br hover:from-gray-300 hover:via-gray-300 hover:to-[#8C52FF]">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg1.png"
                  alt="Strategy Icon"
                  className="w-24 h-28 mb-4 mt-8"
                />
              </div>
              <h3 className="text-2xl font-bold text-black">Strategy and Research</h3>
              <p className="text-gray-900 mt-2 text-lg">
                Executing extensive research practices for your project idea we devise a robust strategy that synchronizes with your thought process and our agile methodology.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl transition duration-500 hover:bg-gradient-to-br hover:from-gray-300 hover:via-gray-300 hover:to-[#8C52FF]">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg2.png"
                  alt="Product Design Icon"
                  className="w-24 h-28 mb-4 mt-8"
                />
              </div>
              <h3 className="text-2xl font-bold text-black">Prospective Product Design</h3>
              <p className="text-gray-900 mt-2 text-lg">
                Every division of our team starts brainstorming to put forward the best possible solutions capable of providing a comprehensive and secure user experience.      </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl transition duration-500 hover:bg-gradient-to-br hover:from-gray-300 hover:via-gray-300 hover:to-[#8C52FF]">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg3.png"
                  alt="Development Icon"
                  className="w-24 h-28 mb-4 mt-8"
                />
              </div>
              <h3 className="text-2xl font-bold text-black">Robust and Secure Development</h3>
              <p className="text-gray-900 mt-2 text-lg">
                We have a team of skilled developers led by experienced leaders putting together their collaborative approach, developing an optimum and scalable solution.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl transition duration-500 hover:bg-gradient-to-br hover:from-gray-300 hover:via-gray-300 hover:to-[#8C52FF]">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg4.png"
                  alt="QA Icon"
                  className="w-24 h-28 mb-4 mt-8"
                />
              </div>
              <h3 className="text-2xl font-bold text-black">Quality Assurance and Support</h3>
              <p className="text-gray-900 mt-2 text-lg mb-12">
                We ensure a bug-free life cycle for the product/solution by using industry-standard quality testing practices and our support team is there for you 24/7.
              </p>
            </div>
          </div>
        </div>



        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-6 rounded-3xl flex flex-col items-center w-11/12 ml-14">
          <h3 className="text-5xl font-bold py-5 mb-[-4]">Your Ideas and Our Empirical Solutions</h3>
          <p className="text-gray-200 py-5 mb-4 text-2xl">
            We offer creatively elegant and functionally articulate designs for
            enhancing your visual presence.
          </p>
          <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] :bg-transparent :border-white -all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
            <span className="relative z-10 mr-6">Read More</span>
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
          <div className="mt-16 bg-black text-white py-8 mb-16">
          <h2 className="text-center text-5xl font-bold py-4">Serving Every Industry</h2>
          <p className="text-center text-gray-200 mt-2 py-2 text-3xl">
            We have been successfully serving every industry
          </p>
          <p className="text-center text-gray-300 text-lg mt-1 py-2">
            Trust our designing process and skills as they will leave a positive and healthy brand perception on your users.
          </p>
          <div className="space-y-8 p-32 gap-8">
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
                    className="w-8 h-8 mr-2 ml-2"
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
                  Bringing business closer to customers, educating them, and creating reliability using UI/UX enabled marketable designs.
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
                    className="w-8 h-8 mr-2 ml-2"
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
                  Our UI/UX designs will help your brand to be vocal and gain a progressive momentum in this digital world.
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
                    className="w-8 h-8 mr-2 ml-2"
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
                  We care about how your users think about you. Visually exemplary, that is what you can be using our UI/UX designs.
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
                    className="w-8 h-8 mr-2 ml-2"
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
                  No matter the challenge we are ready to deliver spectacular graphics and UI/UX that vibrantly expresses your message.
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

export default UIUXDesignPage;
