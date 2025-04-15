"use client";
import React, { MouseEvent } from "react";
import '../../../components/Buttons/Button.css';
import Image from "next/image";

export default function Hero() {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    ripple.style.left = "-5%";
    ripple.style.top = "50%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white px-6 sm:px-10 lg:px-20 py-14 sm:py-20 lg:py-24 relative">
      <div className="relative flex flex-col lg:flex-row items-center lg:items-center lg:h-auto gap-12 lg:ml-10">
        
        {/* Text Section */}
        <div className="lg:w-[50%] w-full text-center lg:text-left">
          <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold leading-tight">
            Our Impact in Numbers
          </h1>
<<<<<<< HEAD
          <p className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] mt-4 sm:mt-6 leading-relaxed">
=======
          <p className="lg:text-[24px] md:text-[24px] text-[16px]  mt-4 sm:mt-6 leading-relaxed">
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
            We take pride in our journey of innovation, growth, <br className="hidden sm:block" /> 
            and excellence. Here&apos;s how Bytuprise is making a difference!
          </p>

          {/* Button */}
          <div className="mt-8 flex justify-center lg:justify-start">
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-2 border-[#8C52FF] hover:bg-[#8C52FF] px-12 py-3 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-lg font-medium"
            >
              <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
              Join Our Journey
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="lg:w-[50%] w-full flex justify-center">
          <Image
            src="/images/statsAnimation.png"
            alt="statsAnimation"
            width={600}
            height={600}
            className="w-[90%] sm:w-[80%] lg:w-[600px] 
                       h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px] 
                       object-cover object-right rounded-lg shadow-lg "
          />
        </div>
      </div>
    </div>
  );
}



