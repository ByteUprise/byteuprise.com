"use client";

import React, { useState } from "react";

const GetStartedSection: React.FC = () => {
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setMousePosition(null);
  };

  return (
    <section className="px-4 md:px-16 py-8 md:py-24 bg-black">
      <div
        className="relative flex flex-col justify-center items-center text-center p-8 md:p-12 bg-black rounded-3xl border border-[#8C52FF] min-h-[750px] max-w-full mx-auto overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {mousePosition && (
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none transition-all duration-500 ease-out"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(140, 82, 255, 0.3), transparent 80%)`,
            }}
          />
        )}
        <h2 className="text-purple-500 mb-4 text-2xl md:text-3xl">Get Started</h2>
        <h3 className="text-2xl md:text-5xl font-bold mb-6">Begin Your Learning Journey</h3>
        <p className="text-gray-300 mb-10 text-base md:text-lg">
          Take the first step towards your tech career. Our next cohort starts soon!
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-colors text-lg">
            Enroll Now
          </button>
          <button className="border border-gray-600 hover:border-purple-500 text-white px-10 py-4 rounded-full font-semibold transition-colors text-lg">
            Download Syllabus
          </button>
        </div>
      </div>
    </section>
  );
};

export default GetStartedSection;