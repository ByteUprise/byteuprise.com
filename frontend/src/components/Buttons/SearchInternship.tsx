'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const Startapplicationbutton = () => {
    const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
        const button = e.currentTarget;
        const ripple = button.querySelector('.ripple') as HTMLElement;
        
        // Center the ripple effect on the button
        ripple.style.left = '10%';
        ripple.style.top = '20%';
        ripple.classList.add('animate-ripple');
      };
    
      const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
        const button = e.currentTarget;
        const ripple = button.querySelector('.ripple') as HTMLElement;
        ripple.classList.remove('animate-ripple');
      };

  return (
    // <div className="main inline-block mt-[450px] md:mt-[590px] ml-[100px] md:ml-[440px]">
    //   <button
    //     onMouseEnter={handleMouseEnter}
    //     onMouseLeave={handleMouseLeave}
    //     className="animated-button text-[#8C52FF] text-lg md:text-2xl relative inline-block border-[1px] border-gray-600 hover:bg-[#8C52FF] hover:text-[white] hover:border-[#8C52FF] px-2 py-1 md:px-6 md:py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"
    //   >
    //     <span className="ripple absolute w-16 h-12 bg-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
    //     Search Internships
    //   </button>
    // </div>
    <div className="main inline-block mt-[450px] md:mt-[590px] ml-[100px] md:ml-[440px]">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="group relative inline-block border-[1px] border-gray-700 hover:bg-[#8C52FF] md:text-2xl px-8 py-2  md:py-4 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                    >
                      <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                      
                      Start Application →
                    </button>
                  </div>
  )
}

export default Startapplicationbutton