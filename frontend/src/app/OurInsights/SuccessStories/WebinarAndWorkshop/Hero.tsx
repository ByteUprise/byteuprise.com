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
    <div className="bg-black text-white ">
      <div className="md:h-[700px]">
        <div className=" relative  lg:left-24 pr-16 sm:pr-0 mt-16 md:mt-24">
          <Image
            src="/images/circle.png"
            className="h-[auto] md:h-[700] w-full  md:mr-16 lg:h-[600px]"
            alt="Circle"
            height={700}
            width={1500}
          />
          <div className="absolute sm:top-1/4">
            <h1 className="font-bold  lg:pl-2 pt-10 sm:pl-0 text-[40px] md:text-5xl text-center">
              Learn, Upskills, and Network
              <br /> with ByteUprise Webinars
              <br /> and workshops
            </h1>

            <div className="main sm:absolute top-1/6  mt-8 md:pl-[1rem] sm:pl-0 flex justify-center">
              {buttonData.map((button, index) => (
                <button
                  key={index}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-7 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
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
