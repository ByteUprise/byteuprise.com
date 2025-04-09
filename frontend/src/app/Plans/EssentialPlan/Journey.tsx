// src/app/Plans/EssentialPlan/Journey.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MouseEvent } from "react";
import "../../../components/Buttons/Button.css"; // Assuming the custom button styles are here

const Journey = () => {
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
    <div className="bg-black text-white pb-5 pt-[10rem] px-[20px] md:px-[105px]">
      <div className="min-h-[750px] border-2 sm:border-4 md:border-2 border-[#8C52FF] rounded-[50px] py-[6rem] bg-custom-gradient-2 hover:bg-custom-gradient">
        <h1 className="text-center font-bold text-[32px] md:text-5xl">
          Start Your Web Development Journey Today
        </h1>

        <p className="text-center pt-[1rem] text-xl">
          Transform your career with our comprehensive web development program
        </p>
        <h3 className="text-center font-medium text-[24px] md:text-4xl pt-[2rem]">
          Essential Plan
        </h3>
        <p className="text-center mt-8">
          <span className="text-center font-bold text-5xl">&#8377;999</span>
          /month
        </p>

        <div className="main flex justify-center pt-6">
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative inline-block border-[1px] border-[#8C52FF] bg-[#8C52FF] px-5 py-1 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-white"
          >
            <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
            <Image
              src="/images/cap.png"
              alt="cap-icon"
              className="inline-block mr-2 pb-1"
              height={30}
              width={30}
            />
            1 Month Program
          </button>
        </div>

        <p className="text-center text-lg font-medium pt-10">
          Upcoming Course Start Dates
        </p>
        <div className="flex flex-wrap justify-center gap-[1rem] mt-[2rem]">
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">Upcoming 5th Date</p>
            <p className="text-center">10 spots left</p>
          </div>
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">Upcoming 15th Date</p>
            <p className="text-center">15 spots left</p>
          </div>
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">Upcoming 25th Date</p>
            <p className="text-center">20 spots left</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-[1rem] mt-[2rem]">
          <div className="h-[5rem] w-[15rem]">
            <div className="flex justify-center">
              <Image
                src="/images/grp-1.png"
                className="block mt-4"
                alt="grp"
                height={30}
                width={30}
              />
            </div>
            <p className="text-center pt-2">Master Web Development in 1 month</p>
          </div>
          <div className="h-[5rem] w-[15rem]">
            <div className="flex justify-center">
              <Image
                src="/images/grp-2.png"
                className="block mt-4"
                alt="grp"
                height={30}
                width={30}
              />
            </div>
            <p className="text-center pt-2">Join 100+ Happy Learners</p>
          </div>
          <div className="h-[5rem] w-[15rem]">
            <div className="flex justify-center">
              <Image
                src="/images/grp-3.png"
                className="block mt-4"
                alt="grp"
                height={30}
                width={30}
              />
            </div>
            <p className="text-center pt-2">Career support included</p>
          </div>
        </div>

        {/* Enroll Now Button with Link */}
        <div className="main flex justify-center pt-6">
          <Link href="/Careers/ApplyNow">
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-10 py-4 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white font-bold"
            >
              <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
              Enroll now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Journey;
