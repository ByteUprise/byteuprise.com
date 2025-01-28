import React from "react";
import Image from "next/image";

export default function Journey() {
  return (
    <div className="bg-black text-white  pb-5  pl-[3rem] pr-[3rem] pt-[10rem]  md:pl-[5rem] md:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem]">
      <div className="min-h-[750px]  border-2 sm:border-4 md:border-2 border-[#8C52FF] rounded-3xl pl-5 pr-5  bg-custom-gradient-2 hover:bg-custom-gradient ">
        <h1 className="text-center font-bold text-3xl sm:text-3xl md:text-5xl pt-[5rem]">
          Start Your Web Development Journey Today
        </h1>

        <p className="text-center pt-[1rem] text-xl">
          Transform your career with our comprehensive web development program
        </p>
        <h3 className="text-center font-medium text-5xl pt-[2rem]">
          Growth plan
        </h3>
        <p className="text-center mt-8">
          <span className="text-center font-bold text-5xl">&#8377;999</span>
          /month
        </p>
        <div className="flex justify-center mt-[2rem]  ">
          <button className="flex gap-[1rem] bg-[#8C52FF] p-4 rounded-[40px]">
            <Image src="/images/cap.png" alt="cap-icon" className="block" /> 1
            Month Program
          </button>
        </div>
        <p className="text-center text-lg font-medium pt-10">
          {" "}
          Upcoming Course Start Dates
        </p>
        <div className="flex flex-wrap justify-center gap-[1rem] mt-[2rem]">
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">March 15, 2024</p>
            <p className="text-center ">10 spots left</p>
          </div>
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">April 1, 2024</p>
            <p className="text-center ">15 spots left</p>
          </div>
          <div className="h-[5rem] w-[15rem] bg-[#8C52FF] rounded">
            <p className="text-center pt-4 font-medium">April 15, 2024</p>
            <p className="text-center ">20 spots left</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-[1rem] mt-[2rem]">
          <div className="h-[5rem] w-[15rem] ">
            <div className="flex justify-center">
              <Image
                src="/images/grp-1.png"
                className="block h-8 w-8 mt-4"
                alt="grp1"
              />
            </div>
            <p className="text-center pt-2 ">
              Master Web Development in 1 month
            </p>
          </div>
          <div className="h-[5rem] w-[15rem] ">
            <div className="flex justify-center">
              <Image
                src="/images/grp-2.png"
                className="block h-8 w-8 mt-4"
                alt="grp1"
              />
            </div>
            <p className="text-center pt-2 ">Join 100+ Happy Learners</p>
          </div>
          <div className="h-[5rem] w-[15rem] ">
            <div className="flex justify-center">
              <Image
                src="/images/grp-3.png"
                className="block h-8 w-8 mt-4"
                alt="grp1"
              />
            </div>
            <p className="text-center pt-2 ">Career support included</p>
          </div>
        </div>
        <div className="flex justify-center mt-8 pb-5">
          <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-lg font-lg text-[#8C52FF] border border-white rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white">
            Enroll Now
            <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
          </button>
        </div>
      </div>
    </div>
  );
}
