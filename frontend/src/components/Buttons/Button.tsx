'use client';

import React, { MouseEvent } from 'react';
import Link from 'next/link'; // Import Link from next/link
import './Button.css';

const Button: React.FC = () => {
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
      <Link href="/letsConnect">
        <button
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="animated-button relative inline-block border-[1px] border-[#8C52FF] w-full hover:bg-[#8C52FF] px-5 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden"
        >
          <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
          let&apos;s connect
        </button>
      </Link>
    </div>
  );
};

export default Button;