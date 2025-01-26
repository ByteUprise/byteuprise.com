'use client'
import React from 'react'
import { MouseEvent } from 'react';
import './Button.css';

const Startapplicationbutton = () => {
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
        className="animated-button text-[#8C52FF] text-sm md:text-sm relative inline-block border-[1px] border-gray-600 hover:bg-[#8C52FF] hover:text-[white] hover:border-[#8C52FF] px-3 py-1.5 md:px-4 md:py-2.5 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"
      >
        <span className="ripple absolute w-12 h-8 bg-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
        Let's Connect →
      </button>
    </div>
  )
}

export default Startapplicationbutton;
