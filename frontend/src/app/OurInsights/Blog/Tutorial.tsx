"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

import { MouseEvent } from "react";
import "../../../components/Buttons/Button.css";
import Image from "next/image";

export default function Tutorial() {
  const data = [
    {
      Image: "/images/b-29.png",
      Field: "Beginner",
      Time: "8 Hours",
      Title: "javaScript Fundamentals",
      Description:
        "Learn the basic of javaScript Programming including variable , functions, and DOM Manipulation",
    },

    {
      Image: "/images/b-30.png",
      Field: "Intermediate",
      Time: "12 Hours",
      Title: "Python for Data Science",
      Description:
        "Master Python libraries link NumPy and Pandas for data analysis and visualization ",
    },

    {
      Image: "/images/b-31.png",
      Field: "Advanced",
      Time: "15 Hours ",
      Title: "React Advanced Pattern",
      Description:
        "Deep dive into advanced React patterns , hooks , and performance optimization",
    },

    {
      Image: "/images/b-32.png",
      Field: "Intermediate",
      Time: "10 hours",
      Title: "Vue.js Essentials",
      Description:
        "Build reactive web applications with Vue.js framework and its ecosystem",
    },

    {
      Image: "/images/b-33.png",
      Field: "Advanced",
      Time: "14 Hours ",
      Title: " Node.js Backend",
      Description:
        "Master server-side javaScript with Node.js and Express framework",
    },

    {
      Image: "/images/b-34.png",
      Field: "Intermediate",
      Time: "16 Hours",
      Title: "Angular Development",
      Description:
        "Learn enterprise-level web-development with angular framework",
    },
  ];

  const fieldColors = [
    "bg-green-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-yellow-500",
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "-5%";
    ripple.style.top = "50%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white pb-20  justify-center pl-4 pr-4 lg:pl-16 lg:pr-16  md:pl-16 md:pr-16 sm:pl-16 sm:pr-16">
      {/* HEADING */}
<<<<<<< HEAD
      <h1 className="text-center font-bold text-white text-[32px] md:text-[60px] pt-20">
=======
      <h1 className="text-center font-bold text-white lg:text-[70px] md:text-[60px] text-[40px] pt-20">
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
        Top Rated Tutorial
      </h1>

      {/* CARD PART */}
      <div className="flex flex-wrap justify-center  gap-6 ">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="md:h-[420px]   bg-custom-gradient-2 hover:bg-custom-gradient mt-20  lg:w-[350px] w-[100%] "
          >
            <div>
              <Image src={item.Image} alt={item.Title}  height={380} width={380} className="lg:h-[200] w-[100%] md:w-[100%] sm:w-[100%] h-[200px]"/>
            </div>
            <div className="flex gap-2 pt-2 items-center">
              <p
                className={`${
                  fieldColors[idx % fieldColors.length]
                } ml-4 pt-[2px] px-4 text-[10px] rounded-[5px] font-bold`}
              >
                {item.Field}
              </p>
              <p className="text-[16px] pt-1">{item.Time}</p>
            </div>
            <div>
              <p className="pl-4 pt-2 text-[18px]">{item.Title}</p>
              <p className={`pt-2 pl-4 text-[16px]`}>{item.Description}</p>
            </div>

            <div className={`${idx === 0 ? "pt-2" : "pt-[20px]"}`}>
              <div className="">
                <button
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="group relative inline-block border-[1px] text-[14px] md:text-[18px] border-[#8C52FF] hover:bg-[#8C52FF] px-5 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white bottom-2 "
                >
                  <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
                  Start Learning
                  <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
