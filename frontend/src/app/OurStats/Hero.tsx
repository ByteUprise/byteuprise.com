"use client";
import React, { MouseEvent } from "react";
import "../../components/Buttons/Button.css";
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

  return (
    <div className="bg-black text-white lg:pl-16 lg:pr-16 md:pl-8 md:pr-8 sm:pl-4 sm:pr-4 lg:pt-0 sm:mt-32 md:pt-4">
      <div className="lg:h-[600px] lg:w-full pt-12 lg:pt-2">
        <div className="relative">
          {/* Responsive Image */}
          <Image
            src="/images/statsAnimation.png"
            alt="statsAnimation"
<<<<<<< Updated upstream
            width={1200}
            height={600}
=======
            width={40}
            height={50}
>>>>>>> Stashed changes
            className="w-full h-auto lg:h-[600px] lg:w-[1200px] sm:h-[400px] sm:w-full pr-32 sm:pr-0 md:pr-0 lg:pr-0"
          />

          {/* Text Positioning */}
          <h1 className="absolute top-2  lg:left-0 md:top-10 left-6 lg:top-12 lg:text-[55px] text-[32px] font-bold mt-40 sm:text-[28px] lg:mt-0 md:mt-0 sm:mt-8 md:text-[32px]">
            Our Impact in Numbers
          </h1>
          <p className="absolute lg:left-0 lg:top-36 sm:top-[100px] md:top-[100px] left-8 lg:text-[24px] text-[16px] md:text-[16px] mt-24 md:mt-0 sm:text-[14px]  lg:mt-0 sm:mt-0">
            We take pride in our journey of innovation, growth, <br /> and
            excellence. Here&apos;s how Bytuprise is making a difference!
          </p>

          {/* Button Section */}
          <div className="main absolute lg:left-0 lg:top-60   md:left-8 sm:top-[100px] md:top-[170px]  flex justify-center mt-48 lg:mt-0 sm:mt-16 md:mt-0 left-20">
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-14 py-1 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
            >
              <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
              Join Our Journey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
