'use client'
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import { MouseEvent } from 'react';
import '../../../components/Buttons/Button.css';

export default function plan() {

    const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector('.ripple') as HTMLElement;
      
      // Center the ripple effect on the button
      ripple.style.left = '-5%';
      ripple.style.top = '50%';
      ripple.classList.add('animate-ripple');
    };
  
    const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector('.ripple') as HTMLElement;
      ripple.classList.remove('animate-ripple');
    };

  return (
    <div className="bg-black text-white h-[800px] w-auto">
      <h1 className="font-medium text-center pt-[8rem] text-[40px] md:text-6xl md:pl-[5rem] md:pr-[5rem]">
        Mastery Plan
      </h1>
      <p className="text-center text-xl pt-5 pl-5 pr-5 ">
        Master web development fundamentals in just 6 months with our intensive, hands-on program designed for beginners. <br />
        This plan offers a comprehensive curriculum that covers everything from the basics to advanced concepts in web development.<br />
        You&apos;ll work on complex, real-world projects that help you develop critical problem-solving skills and gain practical experience. <br />
        With expert mentorship and a structured learning path, you&apos;ll be fully prepared to build professional-grade applications <br />
        and embark on a successful tech career.
      </p>

      <div className="main flex justify-center pt-6">
        <a href="http://localhost:3000/Careers/ApplyNow" target="_blank" rel="noopener noreferrer">
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
          >
            <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 "></span>
            Enroll now 
            <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
          </button>
        </a>
      </div>

      <div className="h-[500px] w-[100%] flex justify-center">
        <Image src="/images/NN.gif" alt="nnImage" height={100} width={1200} className="block"/>
      </div>
    </div>
  );
}
