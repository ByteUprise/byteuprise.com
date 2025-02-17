"use client";
import DownloadSyllabusButton from "@/components/Buttons/DownloadSyllabusbutton";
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
    <section className="px-[20px] md:px-[72px] py-4 md:py-24 bg-black">
      <div
        className="relative flex flex-col justify-center items-center text-center p-4 md:p-24 bg-black rounded-[50px] border-2 border-[#8C52FF] max-w-5xl mx-auto overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {mousePosition && (
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none transition-all duration-500 ease-out"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(124, 85, 200, 0.7), transparent 50%)`,
            }}
          />
        )}
        <h2 className="text-purple-500 mb-4 text-xl md:text-3xl">Get Started</h2>
        <h3 className="text-[32px] md:text-5xl font-bold mb-6">Begin Your Learning Journey</h3>
        <p className="text-gray-300 mb-10 text-[16px] md:text-3xl">
          Take the first step towards your tech career. Our next cohort starts soon!
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
        <button className="dm-sans px-10 py-2 md:py-4  md:text-2xl font-bold rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2">
        Enroll Now
          </button>
          <DownloadSyllabusButton/>
        </div>
      </div>
    </section>
  );
};

export default GetStartedSection;