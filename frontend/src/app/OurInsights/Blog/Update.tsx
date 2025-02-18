"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { MouseEvent } from "react";
import Image from "next/image";
import "../../../components/Buttons/Button.css";
export default function Update() {
  const Data = [
    {
      img: "/images/b-5.png",
      date: "Sep 28, 2024",
      title: "Window Blog",
      description: "Window 11 receives major productivity updates",
    },
    {
      img: "/images/b-6.png",
      date: "Sep 25, 2024",
      title: "Security Blog",
      description: "Enhance Security features coming to microsoft Defender",
    },
    {
      img: "/images/b-7.png",
      date: "Sep 20, 2024",
      title: "Xbox Wire",
      description: "Xbox Game Pass adds 10 new titls this moment",
    },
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
    <div>
      {/* Make sure the black background is applied to the entire section */}
        <div>
        <h1 className="bg-black text-white sm:pl-20 text-xl font-bold sm:pt-10 text-center sm:text-start pt-5 pb-5">
        Latest Updates
      </h1>
      <div className="flex  flex-wrap bg-black pb-5 gap-10  px-2 md:px-16 justify-center lg:justify-start md:justify-start sm:justify-start  ">
        {Data.map((item, idx) => (
          <div key={idx} className="pt-4  md:h-[350px] md:w-[100%] lg:w-[350px] relative overflow-hidden">
            {" "}
           
            <Image
              src={item.img}
              alt="Update Image"
              className="sm:h-[100%] sm:w-[100%] h-[350px] w-[100%]"
              height={350}
              width={350}
            />
            <div className="flex gap-4 mt-2 ">
              {/* Date and title with proper position */}
              <p className="text-[10px]  absolute sm:bottom-[60px] bottom-10 sm:left-4 text-white">
                {item.date}
              </p>
              <p className="text-[10px]  absolute sm:bottom-[60px] bottom-10 sm:left-[80px] left-20 text-white ">
                {item.title}
              </p>
            </div>
            {/* Description */}
            <p className="sm:mt-2 text-white relative bottom-[70px] sm:left-4 text-sm font-bold ">
              {item.description}<span><FaArrowRight className="inline ml-[2px]"/></span>
            </p>
          </div>
        ))}

      </div>
      <div className="main flex justify-center pt-6 bg-black pb-10">
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
          >
            <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
           Load More Content
            <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
          </button>
        </div>
        </div>
    </div>
  );
}
