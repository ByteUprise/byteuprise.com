'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const ApplyNowbutton = () => {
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
    <div className="main inline-block">
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="mb-24 animated-button text-[#8C52FF] relative inline-block border-t-[1px] border-b-[1px] border-white hover:bg-[#8C52FF] hover:text-[white] px-16 py-4 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"

        style={{
          position: "relative",
          overflow: "hidden",
        }}
        
              >
        <span className="ripple absolute w-4 h-4 bg-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
        <p className=" text-lg text-gray-300">
        Apply Now →                    </p>
       
      </button>
    </div>
  )
}

export default ApplyNowbutton