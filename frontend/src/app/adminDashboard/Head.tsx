"use client";
import React from "react";
import { MouseEvent } from "react";
import { TiArrowSync } from "react-icons/ti";
import { FaFileAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";
import { Bell, Settings , Search} from "lucide-react";

const menuItems = [
  "DASHBOARD",
  "USER MANAGEMENT",
  "INTERNSHIP & JOB",
  "SERVICES",
  "TRAINING & SKILLS",
  "RESOURCES",
  "PAYMENTS",
  "ANALYTICS",
  "SUPPORT",
  "SETTINGS",
];

export default function Head() {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.style.left = "10%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white lg:px-16 px-4 pt-20 overflow-x-hidden pb-10 space-y-10">
      {/* LOGO & BRANDNAME */}
      <nav className="bg-[#292727] text-white px-6   flex flex-wrap items-center justify-between rounded-lg py-3 -mt-20">
  {/* Logo Section */}
  <div className="flex items-center">
    <Image src="/blogs&user (15).png" alt="Byte Uprise Logo" width={95} height={60} className="p-2" />
  </div>

  {/* Search Bar */}
  <div className="relative flex-1 max-w-lg mx-auto lg:ml-80 md:ml-20 sm:ml-10 w-full">
    <input
      type="text"
      placeholder="Search anything...."
      className="w-full px-4 py-2 pr-10 rounded-full bg-white text-gray-900 focus:outline-none"
    />
    <Search className="absolute right-3 top-2.5 text-gray-500" size={20} />
  </div>

  {/* Icons Section */}
  <div className="flex items-center space-x-4 mt-2 lg:mt-0">
    <Bell className="text-purple-600 cursor-pointer" />
    <Settings className="text-purple-600 cursor-pointer" />
    <Image src="/blogs&user (12).jpg" alt="User Profile" width={40} height={40} className="rounded-full" />
  </div>
</nav>


      {/* NAVBAR */}
      <div className="w-full max-w-6xl mx-auto bg-[#37393A]  p-2 space-y-1">
      {/* Upper Row */}
      <div className="flex flex-wrap justify-center sm:justify-between gap-1">
        {menuItems.slice(0, 5).map((item, index) => (
          <div
            key={index}
            className={`px-8 py-2 rounded-md text-white text-sm sm:text-lg font-semibold ${
              index === 0 ? "bg-purple-600" : " hover:bg-gray-700"
            }`}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Lower Row */}
      <div className="flex flex-wrap justify-center sm:justify-between gap-1">
        {menuItems.slice(5).map((item, index) => (
          <div
            key={index}
            className="px-4 py-2  text-white text-sm sm:text-lg font-semibold  hover:bg-gray-700"
          >
            {item}
          </div>
        ))}
      </div>
    </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-wrap mt-10 items-center justify-center w-full px-4">
  {/* Container for Profile & Icons, spread out to both ends */}
  <div className="flex items-center justify-between w-full px-4">
    
    {/* Profile Info Section (Left Aligned) */}
    <div className="flex items-center gap-4 text-left">
      <Image
        src="/images/i-2.png"
        alt="Profile"
        className="rounded-full w-16 h-16"
        height={64}
        width={64}
      />
      <div>
        <p className="font-semibold text-lg">Welcome Back, Sarah Johnson</p>
        <p className="text-gray-400">Admin ID: STU2024789</p>
      </div>
    </div>

    {/* Icons Section (Right Aligned) */}
    <div className="flex gap-6 sm:gap-8 items-center">
      <FaBell className="text-[#8C52FF] text-[32px] sm:text-[40px] hover:cursor-pointer" />
      <IoSettingsSharp className="text-[#8C52FF] text-[32px] sm:text-[40px] hover:cursor-pointer" />
    </div>

  </div>
</div>

    </div>
  );
}
