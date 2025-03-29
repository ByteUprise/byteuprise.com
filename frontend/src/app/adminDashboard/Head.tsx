"use client";
import React from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp, IoSearch } from "react-icons/io5";
import Image from "next/image";
import Navigation from './admin_payment/navigation'; 
export default function Head() {
  const menuItems = [
    "DASHBOARD",
    "USER MANAGEMENT",
    "INTERNSHIPS & JOB",
    "SERVICES",
    "TRAINING & SKILLS",
    "RESOURCES",
    "PAYMENTS",
    "ANALYTICS",
    "SUPPORT",
    "SETTINGS",
  ];

  return (
    <div className="bg-black text-white lg:px-12 px-4 overflow-x-hidden pb-10 space-y-10">
      <div className="flex flex-wrap justify-between items-center h-auto w-full">
        <div className="flex justify-center md:justify-start w-full md:w-auto">
          <Image
            src="/images/i-1.png"
            height={90}
            width={100}
            className="h-[90px] w-[100px]"
            alt="image"
            priority
          />
        </div>
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto pl-10 lg:pl-0 md:pl-0 sm:pl-0 px-6">
          <div className="relative">
            <input
              placeholder="Search anything...."
              className="py-3 rounded-full lg:w-[500px] md:w-[400px] w-[300px] text-[12px] text-black focus:border-none focus:outline-none pl-4"
            />
            {/* Positioned the icon inside the input box */}
            <div className="h-[30px] w-[30px] rounded-[10px] border border-[#8C52FF] absolute right-2 top-1 flex justify-center items-center">
              <IoSearch className="text-[#8C52FF]" />
            </div>
          </div>

          <div className="flex gap-8 flex-wrap justify-center md:justify-start items-center md:pb-4 sm:pb-4 pb-4">
            {/* ICONS */}
            <div className="flex gap-8 mt-1">
              <FaBell className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
              <IoSettingsSharp className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
            </div>
          </div>
          <div className="mt-3 md:mb-4 sm:mb-4 mb-4 lg:pl-4">
            <Image
              src="/images/i-2.png"
              alt="Profile"
              className="rounded-full w-12 h-12"
              height={48}
              width={48}
              priority
            />
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      {/* <div className="pl-4 pr-4 lg:px-4">
        <div className="w-full h-auto bg-[#3D3D3D] rounded-[10px] mt-10">
          <ul className="flex flex-wrap py-2 px-2">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className={`w-[45%] sm:w-[45%] md:w-[30%] lg:w-[20%] text-center pt-2 lg:text-[16px] md:text-xl sm:text-sm text-[16px] font-bold ${
                  item === "DASHBOARD" ? "bg-[#8C52FF] pt-2 lg:pt-1 rounded-[5px]" : ""
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div> */}

      {/* Use the pre-made Navbar component */}
      <Navigation />
    </div>
  );
}