"use client";
import React, { MouseEvent } from "react";

import { FaUserPlus } from "react-icons/fa";
import Header from "./Header";
import Navigation from '../admin_payment/navigation'; 
import Card from "./card";

export default function Head() {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const ripple = e.currentTarget.querySelector(".ripple") as HTMLElement;
    if (ripple) {
      ripple.classList.add("animate-ripple");
    }
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const ripple = e.currentTarget.querySelector(".ripple") as HTMLElement;
    if (ripple) {
      ripple.classList.remove("animate-ripple");
    }
  };

  return (
    <div className="bg-black text-white min-h-screen flex flex-col lg:px-16 px-4 pb-10 space-y-10">
      <Header />
      <Navigation />

      {/* Profile Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between mt-10 items-center w-full px-4 gap-4">
        {/* Profile Info */}
        <div className="flex items-center gap-2">
          <p className="text-lg md:text-xl font-semibold">Ticket Management</p>
        </div>

        {/* Buttons Section */}
        <div className="flex flex-wrap justify-center md:justify-end gap-4">
          <button className="flex items-center rounded-full border border-[#8C52FF] px-4 md:px-8 py-2 text-white hover:bg-black transition-colors duration-300 bg-[#8C52FF]">
            Generate Reports
          </button>

          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="flex items-center rounded-full border border-[#8C52FF] px-4 md:px-8 py-2 text-white hover:bg-black transition-colors duration-300"
          >
            <FaUserPlus className="text-[#8C52FF] cursor-pointer mr-2" />
            <span className="text-[#8C52FF]">Assign Tickets</span>
          </button>
        </div>
      </div>

      {/* Card Component Render */}
      <Card />
    </div>
  );
}