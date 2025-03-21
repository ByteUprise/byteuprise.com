"use client";
import React from "react";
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

    // Center the ripple effect on the button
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
    <Bell className="text-[#8C52FF] cursor-pointer" />
    <Settings className="text-[#8C52FF] cursor-pointer" />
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
              index === 7 ? "bg-purple-600" : " hover:bg-gray-700"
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
           
            className={`px-8 py-2 rounded-md text-white text-sm sm:text-lg font-semibold ${
              index === 2 ? "bg-purple-600" : " hover:bg-gray-700"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-wrap mt-10 items-center justify-center w-[1150px]">
  {/* Container for Profile & Icons, spread out to both ends */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between mt-6 items-center w-full px-4 gap-4  ">
         {/* Profile Info */}
         <div className="flex items-center gap-2">
           <p className="text-xl font-semibold -ml-4">Analytics Dashboard</p>
         </div>
 
         {/* Buttons Section */}

         <div className="flex flex-wrap justify-center md:justify-end gap-4">
        
          <button
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                      >
                        <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                        <span className="">View Website Analytics</span>
                      </button>
           <button className="flex items-center rounded-full border border-[#8C52FF] px-8 py-2 text-white hover:bg-black transition-colors duration-300 bg-[#8C52FF]">
             Generate Reports
           </button>

           <button className="flex items-center  border border-[#37393A]  px-8 py-2 text-white hover:bg-black transition-colors duration-300 ">
             Last 7 days
           </button>
           
         </div>
       </div>
      </div>

    </div>
  );
}
