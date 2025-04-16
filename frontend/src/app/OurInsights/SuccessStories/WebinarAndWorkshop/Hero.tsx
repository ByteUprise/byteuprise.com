"use client";
import React, { MouseEvent } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";

export default function Hero() {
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

  const buttonData = [
    {
      label: "Join now",
      onClick: handleMouseEnter,
    },
  ];

  return (
    <div className="bg-black text-white">
      <div className="pt-20">
        {/* Image Container */}
        <div className="relative w-full">
          <Image
            src="/images/circle.png"
            className="h-auto w-full"
            alt="Circle"
            height={700}
            width={1500}
          />

          {/* Content Section for Larger Screens
           */}
          <div className="absolute top-[15rem] left-0 lg:top-[25%] md:top-[30%] sm:top-[35%] lg:left-[4%] md:left-[15%] sm:left-[10%] w-full sm:w-auto pl-4 sm:pl-8 z-10 text-center sm:text-left">
          <div className="grid grid-cols-1 gap-4 ">
            <h1 className="font-inter text-[32px] sm:text-[36px] md:text-5xl lg:text-[40px] leading-tight sm:leading-normal">
              Learn, Upskill, and Network
              <br /> with ByteUprise Webinars
              <br /> and Workshops
            </h1>
            </div>

            {/* Buttons Container */}
            <div className="mt-8 flex justify-center sm:justify-start">
              {buttonData.map((button, index) => (
                <button
                  key={index}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-7 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[16px] font-semibold leading-[24px]"
                >
                  <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
                  {button.label}
                  <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
