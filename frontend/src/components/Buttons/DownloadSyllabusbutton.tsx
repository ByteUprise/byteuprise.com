'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const DownloadSyllabusbutton = () => {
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
        className="ml-4 animated-button text-[#8C52FF] md:text-2xl font-bold relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] hover:text-[white] px-10 py-2 md:py-4 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"
      >
        <span className="ripple absolute w-full h-full bg-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
        Download Syllabus
      </button>
    </div>
  )
}

export default DownloadSyllabusbutton