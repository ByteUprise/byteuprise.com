'use client'
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { MouseEvent } from 'react';
import '../../../components/Buttons/Button.css';

export default function Plan() {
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
        <div className="bg-black text-white w-full">
            <h1 className="font-medium text-center pt-[8rem] text-[40px] md:text-6xl md:px-[5rem]">
                Growth Plan
            </h1>
            <p className="text-justify text-[18px] md:text-xl pt-5 px-5 md:px-24 leading-relaxed">
                Master web development fundamentals in just 3 months with our intensive, hands-on program designed for beginners.
                Whether you&apos;re just starting out or looking to sharpen your skills, this plan will equip you with the essential tools to build dynamic,
                responsive websites and web applications. You&apos;ll learn how to turn your ideas into fully functional, interactive websites while
                gaining practical experience that sets you apart in the job market. Our structured curriculum ensures you get the foundational
                knowledge along with real-world applications, preparing you for a successful career in tech.
            </p>

            {/* Enroll Now Button with Link */}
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

            <div className="h-[500px] w-full flex justify-center">
                <Image src="/images/NN.gif" alt="NN Image" height={100} width={1200} className="block" />
            </div>
        </div>
    );
}
