"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import { MouseEvent } from "react";
import "../../../components/Buttons/Button.css";

export default function Article() {
  const data = [
    {
      Image: "/images/b-35.png",
      Field: "Career Growth",
      Time: "5 min read",
      Title: "How to Land Your First Developer Job",
      Description:
        "Essential tips and startegies for breaking into the tech industry as a developer...",
    },

    {
      Image: "/images/b-36.png",
      Field: "Interviews",
      Time: "8 min read",
      Title: "Mastering Technical Interviews",
      Description:
        "A Comprehensive guide to preparing for and excelling in technical interviews... ",
    },

    {
      Image: "/images/b-37.png",
      Field: "Resume Tips",
      Time: "6 min read ",
      Title: "Crafting the Perfect Tech Resume",
      Description:
        "Learn how to create a compelling resume that highlight your technical skills...",
    },

    {
      Image: "/images/b-38.png",
      Field: "Data Science",
      Time: "& min read",
      Title: "Breaking into Data Science",
      Description:
        "Essential skills and pathways to start your career in data science...",
    },

    {
      Image: "/images/b-39.png",
      Field: "UX Design",
      Time: " 4 min read",
      Title: "UX Design Career Guide ",
      Description:
        "How to build a succesfull career in UX design from scratch...",
    },

    {
      Image: "/images/b-40.png",
      Field: "DevOps",
      Time: "9 min read",
      Title: "DevOps Career Path",
      Description:
        "Complete guide to starting your career in DevOps engineering...",
    },
  ];

  const fieldColors = [
    "bg-red-500",
    "bg-green-500",
    "bg-orange-500",
    "bg-pink-500",
    "bg-blue-500",
    "bg-purple-500",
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
    <div className="bg-black text-white pb-20 pl-4 pr-4 lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 sm:pl-16 sm:pr-16 ">
      {/* HEADING */}

      <div className="flex sm:justify-between item-center flex-wrap justify-center lg:pl-16 lg:pr-16">
        <div>
<<<<<<< HEAD
      <h1 className=" font-bold text-white text-[32px] md:text-[60px]  pt-20 w-[100%]">
=======
      <h1 className=" font-bold text-white text-[40px] pt-20 w-[100%]">
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
        Latest Article <br/>
      </h1>
      </div>
      
      <div className="mt-20 lg:mt-24">
                <button
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="group relative inline-block  hover:bg-[#8C52FF] text-[14px] md:text-[18px] px-5 py-2 rounded-s-full border-2 border-gray-500 rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white bottom-2 "
                >
                  <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
                  View All Articles
                  <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                </button>
              </div>
      </div>

      {/* CARD PART */}
      <div className=" flex flex-wrap justify-center  gap-4 " >
        {data.map((item, idx) => (
          <div
            key={idx}
            className=" lg:w-[350px] lg:h-[400px]  sm:w-[100%] h-[400px] w-[100%] bg-custom-gradient-2 hover:bg-custom-gradient  mt-10"
          >
            <div>
              <Image src={item.Image} alt={item.Title} height={200} width={350} className="h-[200px] w-[100%]" />
            </div>
            <div className="">
            <div className="flex gap-2 pt-2 items-center ">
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
                  className="group relative inline-block border-[1px] text-[14px] md:text-[18px] border-gray-400 hover:bg-[#8C52FF] px-5 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white bottom-2 "
                >
                  <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
                 Read More
                  <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                </button>
              </div>
            </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
