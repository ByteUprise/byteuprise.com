"use client";

import React, { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const UIUXDesignPage: React.FC = () => {
  // State to keep track of the currently open dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleDropdownToggle = (id: string) => {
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
          <div className="md:w-1/2 text-center md:text-left mt-16 md:mt-[-146px] py-8">
            <h1 className=" text-[32px] md:text-7xl font-bold mb-6">UI/UX Design</h1>
            <p className="mt-4 mb-4 text-[16px] md:text-2xl text-gray-300">
              Shaping your ideas and molding them to look <br  className="hidden md:block"/> effectively appealing
              and easy to navigate <br className="hidden md:block"/> for your users. Our UI/UX design and <br className="hidden md:block"/>
              development services strike the perfect <br className="hidden md:block" /> balance between creative
              virtualization <br className="hidden md:block"/> and disciplined composition.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center ">
            <div className="w-full md:w-[860px]  md:h-[860px] rounded-lg flex items-center justify-center">
              <Image
                src="/images/uiuxcube.gif"
                alt="UI/UX Cube"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-6 bg-black py-8">
          <h2 className="text-[32px] md:text-5xl p-5 mb-16 font-bold text-white">Streamlining the Development Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 px-[20px] md:px-[105px]">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl     hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg1.png"
                  alt="Strategy Icon"
                  width={96}
                  height={112}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="text-[24px] md:text-2xl font-bold text-black">Strategy and Research</h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Executing extensive research practices for your project idea we devise a robust strategy that synchronizes with your thought process and our agile methodology.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg2.png"
                  alt="Product Design Icon"
                  width={96}
                  height={112}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="text-[24px] md:text-2xl font-bold text-black">Prospective Product Design</h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Every division of our team starts brainstorming to put forward the best possible solutions capable of providing a comprehensive and secure user experience.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg3.png"
                  alt="Development Icon"
                  width={96}
                  height={112}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="text-[24px] md:text-2xl font-bold text-black">Robust and Secure Development</h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We have a team of skilled developers led by experienced leaders putting together their collaborative approach, developing an optimum and scalable solution.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg4.png"
                  alt="QA Icon"
                  width={96}
                  height={112}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="text-[24px] md:text-2xl font-bold text-black">Quality Assurance and Support</h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                We ensure a bug-free life cycle for the product/solution by using industry-standard quality testing practices and our support team is there for you 24/7.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="text-[32px] md:text-5xl font-bold py-5 mb-[-4]">Your Ideas and Our Empirical Solutions</h3>
          <p className="text-gray-200 py-5 mb-4 text-[16px] md:text-2xl">
            We offer creatively elegant and functionally articulate designs for
            enhancing your visual presence.
          </p>
          <button className="w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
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
        </div>

        {/* Serving Every Industry */}
        <div className="mt-16 bg-black text-white py-8 mb-16">
          <h2 className="text-center text-[32px] md:text-5xl font-bold py-4">Serving Every Industry</h2>
          <p className="text-center text-gray-200 mt-2 py-2 text-[16px] md:text-3xl">
            We have been successfully serving every industry
          </p>
          <p className="text-center text-gray-300 md:text-lg text-[16px] mt-1 py-2">
            Trust our designing process and skills as they will leave a positive and healthy brand perception on your users.
          </p>
          <div className="space-y-8 py-8 px-[20px] md:px-[105px] md:py-32 gap-8">
            {/* Dropdowns */}
            {["supplychain", "ondemand", "conglomerate", "otherindustries"].map((industry) => (
              <div
                key={industry}
                className={`group bg-white p-4 rounded-xl text-black transition-all duration-300 ${openDropdown === industry ? "bg-gray-100" : ""}`}
              >
                <summary
                  className="cursor-pointer text-lg font-semibold flex items-center justify-between"
                  onClick={() => handleDropdownToggle(industry)}
                >
                  <div className="flex items-center">
                    <Image
                      src={`/images/uiux${industry.charAt(0).toUpperCase() + industry.slice(1)}.png`}
                      alt={`${industry} Icon`}
                      width={32}
                      height={32}
                      className="mr-2 ml-2"
                    />
                    <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                      {industry.replace("-", " ").toUpperCase()}
                    </p>
                  </div>
                  <span className="text-purple-600">▼</span>
                </summary>
                <div
                  className={`mt-4 text-black ml-16 ${openDropdown === industry ? "block" : "hidden"}`}
                >
                  <p>
                    {industry === "supplychain"
                      ? "Bringing business closer to customers, educating them, and creating reliability using UI/UX enabled marketable designs."
                      : industry === "on-demand"
                      ? "Our UI/UX designs will help your brand to be vocal and gain a progressive momentum in this digital world."
                      : industry === "conglomerate"
                      ? "We care about how your users think about you. Visually exemplary, that is what you can be using our UI/UX designs."
                      : "No matter the challenge we are ready to deliver spectacular graphics and UI/UX that vibrantly expresses your message."
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default UIUXDesignPage;
