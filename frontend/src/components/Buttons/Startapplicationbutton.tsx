'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const Startapplicationbutton = () => {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector(".ripple") as HTMLElement;
  
      // Center the ripple effect on the button
      ripple.style.left = "10%";
      ripple.style.top = "20%";
      ripple.classList.add("animate-ripple");
    };
  
    const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector(".ripple") as HTMLElement;
      ripple.classList.remove("animate-ripple");
    };

  return (
    <div className="flex justify-center md:justify-start  mt-2 mb-4">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="group relative inline-block border-[1px] border-gray-700 hover:bg-[#8C52FF] px-8  md:py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                    >
                      <span className="ripple absolute w-[30%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                      
                      Start Application →
                    </button>
                  </div>
  )
}

export default Startapplicationbutton