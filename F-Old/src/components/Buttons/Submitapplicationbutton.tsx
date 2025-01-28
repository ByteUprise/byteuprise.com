'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';
const Submitapplicationbutton = () => {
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
        className="animated-button text-[#8C52FF] text-2xl font-bold w-full relative inline-block border-[1px] border-gray-400 hover:bg-[#8C52FF] hover:text-[white] hover:border-[#8C52FF] px-6 py-4 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"
      >
        <span className="ripple absolute w-full h-16 bg-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
        Submit Application →
      </button>
    </div>
  )
}

export default Submitapplicationbutton