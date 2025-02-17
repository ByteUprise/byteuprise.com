"use client";

import React, { useState } from "react";

const ValuePage: React.FC = () => {
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setMousePosition(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black px-[20px] md:px-[105px] py-4 md:py-8">
      <div
        className="relative w-[90vw]  md:h-[75vh] bg-black p-4 md:p-28 rounded-[30px] shadow-xl text-center border border-purple-500 overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {mousePosition && (
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none transition-all duration-500 ease-out"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(138, 43, 226, 0.8), transparent 50%)`,
            }}
          />
        )}
        <div className=" flex flex-col items-center justify-center">
          {/* Gradient Heading */}
          <h1
            className="text-[32px] md:text-5xl font-extrabold bg-clip-text text-transparent md:mb-8 leading-tight tracking-wide"
            style={{
              fontFamily: '"Bricolage Grotesque", sans-serif',
              backgroundImage: "linear-gradient(to right, #8C52FF, #8C52FF, #8C52FF)",
            }}
          >
            From Vision to Value
            <br />
            Connecting Startups and Customers
          </h1>
          <p className="text-[16px] md:text-xl text-gray-300 mb-6 md:mb-12 leading-relaxed max-w-4xl">
            At ByteUprise, we bridge the gap between innovative startups and customers
            looking for cutting-edge solutions. Whether you&apos;re a startup ready to showcase
            your ideas or a customer seeking tailored products and services, we provide the
            perfect platform to connect, grow, and succeed together.
          </p>
          <div className="flex justify-center space-x-6 ">
            <button className="bg-purple-600 text-white text-[16px] md:text-lg font-medium py-1 md:py-4 px-1 md:px-8 rounded-full hover:bg-purple-800 hover:scale-105 transition duration-300">
              Join The Platform
            </button>
            <button className="border border-purple-600 text-purple-400 text-[16px] md:text-lg font-medium py-1 md:py-4 px-1 md:px-8 rounded-full hover:bg-purple-800 hover:text-white hover:scale-105 transition duration-300">
              Find Your Solution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValuePage;
