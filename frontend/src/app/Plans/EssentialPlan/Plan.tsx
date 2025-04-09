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
    <div className="bg-black text-white px-[20px] md:px-[105px] mt-32">
      <h1 className="text-[40px] md:text-[70px] text-center">
        Essential Plan
      </h1>
      <p className="text-center text-[20px] md:text-xl ">
        Master web development fundamentals in just one month with our intensive, hands-on program designed for beginners. Gain in-depth knowledge, work on real-world projects, and develop problem-solving skills. Our expert-led curriculum ensures you stay on track with interactive lessons, practical exercises, and personalized mentorship. Whether you&apos;re starting fresh or looking to refine your skills, this program will accelerate your journey. Build confidence, enhance creativity, and open doors to exciting opportunities. Enroll now and take your first step toward a successful tech career!
      </p>

      <div className="main flex justify-center pt-6">
        <Link href="http://localhost:3000/Careers/ApplyNow">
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
        <Image src="/images/NN.gif" alt="NN-Image" height={200} width={2000} className="w-[2000px] block"/>
      </div>

    </div>
  );
}
