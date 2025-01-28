import React from "react";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";

export default function plan() {
  return (
    <div className="bg-black text-white h-[1000px]">
      <h1 className="font-medium text-center pt-[8rem] text-6xl">
        Essential Plan
      </h1>
      <p className="text-center text-xl pt-5">
        Master web development fundamentals in just 1 month with our intensive,
        <br /> hands-on program designed for beginners
      </p>
      <div className="flex justify-center mt-8">
        <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-xl font-semibold text-[#8C52FF] border border-white rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white">
          Enroll Now
          <FaArrowRight className="text-[#8C52FF] block group-hover:text-white transition-all duration-500" />
          <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
        </button>
      </div>

      <div className="overflow-hidden">
        <Image
          src="/images/NN.gif"
          className=" object-contain h-screen w-screen"
          alt="Animated GIF"
        />
      </div>
    </div>
  );
}
