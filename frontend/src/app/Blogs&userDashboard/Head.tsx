"use client";
import React from "react";
import { MouseEvent } from "react";
import { TiArrowSync } from "react-icons/ti";
import { FaFileAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";


import { Bell, Settings , Search} from "lucide-react";
// import Cardss from "./Cardss"; 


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
    <div className="bg-black text-white lg:pl-16 lg:pr-16 lg:pt-20 pt-20 md:pt-40 sm:pt-40 overflow-x-hidden pb-10">
      {/* LOGO & BRANDNAME */}
      <nav className="bg-[#292727] text-white px-6  -mt-16 flex items-center justify-between">
      {/* Left Side - Logo Image */}
      <div className="flex items-center bg-[#292727]  rounded-full">
        <Image
          src="/blogs&user (15).png" // Change to your logo path
          alt="Byte Uprise Logo"
          width={95} // Adjust size as needed
          height={60}
          className=" p-2"
        />
      </div>

      {/* Center - Search Bar */}
      <div className="relative flex-1 max-w-lg ml-60 ">
        <input
          type="text"
          placeholder="Search anything...."
          className="w-full px-4 py-2 pr-10 rounded-full bg-white text-gray-900 focus:outline-none "
        />
        <Search className="absolute right-3 top-2.5 text-gray-500 " size={20} />
      </div>

      {/* Right Side - Icons and Profile */}
      <div className="flex items-center space-x-4 ">
        <Bell className="text-purple-400 cursor-pointer" />
        <Settings className="text-purple-400 cursor-pointer" />
        <Image
          src="/blogs&user (12).jpg" // Change to your profile image path
          alt="User Profile"
          width={40}
          height={40}
          className="rounded-full"
        />
      </div>
    </nav>

      {/* NAVBAR */}

      <div className="pl-4 pr-4 mt-16">
        <div className=" w-[100%] lg:h-[40px] bg-[#3D3D3D] rounded-[20px]">
          <ul className="flex flex-wrap justify-center gap-4 p-2">
            <li>DASHBOARD</li>
            <li>INTERNSHIP</li>
            <li>HIRING</li>
            <li>TRAINING & SKILLS</li>
            <li >
              RESOURCES & LEARNING
            </li>
            <li>BLOG & INSIGHTS</li>
            <li className="bg-[#8C52FF] rounded-full px-3 ">PAYMENT & SUBSCRIPTION</li>
          </ul>
        </div>
      </div>


      {/* profile navbar jshone  */}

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
        <p className="font-semibold text-lg">Sarah Johnson</p>
        <p className="text-gray-400">Student ID: STU2024789</p>
      </div>
    </div>

    {/* Icons Section (Right Aligned) */}
    <div className="flex gap-6 sm:gap-8 items-center">
      <FaBell className="text-[#8C52FF] text-[32px] sm:text-[40px] hover:cursor-pointer" />
      <IoSettingsSharp className="text-[#8C52FF] text-[32px] sm:text-[40px] hover:cursor-pointer" />
    </div>

  </div>
</div>


     {/* <Cardss/> */}

    </div>
  );
}
