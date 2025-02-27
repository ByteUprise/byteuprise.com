'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const EnrollNowbutton = () => {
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
    <div className="flex justify-center md:justify-start mt-2 mb-4">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 md:py-4 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                    >
                      <span className="ripple absolute w-[50%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                      
                      Enroll Now →
                    </button>
                  </div>
  )
}

export default EnrollNowbutton