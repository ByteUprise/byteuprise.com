'use client'
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { MouseEvent } from 'react';
import '../../../components/Buttons/Button.css';

export default function plan() {

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector('.ripple') as HTMLElement;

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
    <div className="bg-black text-white px-[20px] md:px-[105px] mt-32">
      <h1 className=" lg:text-[70px] md:text-[60px] text-[40px] text-center font-bold lg:font-semibold">
        Mastery Plan
      </h1>

      <p className="text-left lg:text-[24px] md:text-[24px] text-[16px] md:text-xl">
      Master web development fundamentals in just 6 months with our intensive, hands-on program designed for beginners.
  This plan offers a comprehensive curriculum that covers everything from the basics to advanced concepts in web development.
  You&apos;ll work on complex, real-world projects that help you develop critical problem-solving skills and gain practical experience.
  With expert mentorship and a structured learning path, you&apos;ll be fully prepared to build professional-grade applications
  and embark on a successful tech career.
      </p>

      <div className="main flex justify-center pt-6">
        <Link href="/Careers/ApplyNow">
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
          >
            <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
            Enroll now
            <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
          </button>
        </Link>
      </div>

      <div>
        <Image src="/images/NN.gif" alt="NN-Image" height={200} width={2000} className="w-[2000px] block" />
      </div>
    </div>
  );
}
