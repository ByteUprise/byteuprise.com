"use client"; // Add this to ensure the component is rendered client-side.

import React, { useState } from "react"; // Import useState here.
import { FaCheck } from "react-icons/fa6";
import Image from "next/image";

export default function Skills() {
  const [glowStyle, setGlowStyle] = useState({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setGlowStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 60%)`,
      transition: "background 0.1s ease-out",
      transform: "scale(1.0)",
    });
  };

  return (
    <div className="bg-black text-white pl-[1.5rem] pr-[1.5rem] pb-5 md:pl-[5rem] md:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem]">
      <div
        className="min-h-[550px] border-2 sm:border md:border-2 border-[#8C52FF] rounded-3xl pl-5 pr-5 overflow-hidden"
        style={{
          ...glowStyle,
          border: "1px solid #8c52FF",
        }}
        onMouseMove={handleMouseMove} // Add the event handler here.
        onMouseLeave={() => setGlowStyle({ transform: "scale(1)" })} // Reset effect when mouse leaves.
      >
        <h1 className="text-center pt-4 font-medium text-3xl">
          Skills Development
        </h1>
        <p className="text-center pt-4 pb-4">
          Enhance your professional journey with our comprehensive skills
          development program <br />
          designed to boost your career growth
        </p>

        <div className="flex flex-wrap gap-[2rem]">
          {/* 1st div */}
          <div className="w-full sm:w-full md:w-[45%] lg:w-[30%] h-[400px] sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/img-2.png"
                alt="coding-symbol"
                height={60}
                width={60}
              />
            </div>

            <div>
              <h1 className="font-medium mt-5 text-xl text-center">
                Technical Skills
              </h1>
              <p className="text-sm pt-4 pb-4 text-center">
                Master cutting-edge technologies and tools
                <br /> essential for modern software development. From <br />
                programming languages to development
                <br />
                frameworks, build a strong technical foundation.
              </p>

              <div className="flex justify-center">
                <div className="gap-[1rem]">
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                    <p>Advanced Programming Languages</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                    <p>Cloud computing platforms</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                    <p>DevOps & Automation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2nd Div */}
          <div className="w-full sm:w-full md:w-[45%] lg:w-[30%] h-[400px] sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/E13.png"
                alt="coding-symbol"
                height={100}
                width={90}
              />
            </div>

            <h1 className="font-medium mt-5 text-xl text-center">
              Problem Solving
            </h1>
            <p className="text-sm pt-4 pb-4 text-center">
              Develop critical thinking and analytical skills to <br /> tackle
              complex challenges. Learn structured
              <br /> approaches to problem-solving and decision making
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Analytical Thinking</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Strategic Planning</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Creative Solutions</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3rd Div */}
          <div className="w-full sm:w-full md:w-[45%] lg:w-[30%] h-[400px] sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/E14.png"
                alt="coding-symbol"
                height={100}
                width={90}
              />
            </div>

            <h1 className="font-medium mt-5 text-xl text-center">
              Professional Development
            </h1>
            <p className="text-sm pt-4 pb-4 text-center">
              Enhance your career prospects with essential <br />
              workplace skills. Focus on leadership, <br />
              communication , and professional growth <br />
              opportunities
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Leadership Training</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Communication Skills</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-lg mt-1 text-[#8C52FF]" />
                  <p>Project Management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
