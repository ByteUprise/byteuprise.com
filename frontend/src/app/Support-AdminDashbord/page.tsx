"use client";
import React, { MouseEvent } from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";
import { Bell, Settings, Search } from "lucide-react";
import { FaUserPlus } from "react-icons/fa";

// ✅ Card Component Import (from the same folder)
import Card from "./card"; 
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
    <div className="bg-black text-white lg:px-16 px-4 pt-20 pb-10 space-y-10">
      {/* Navigation Bar */}
      <nav className="bg-[#292727] text-white px-6 flex items-center justify-between rounded-lg py-3 -mt-20">
        {/* Logo Section */}
        <Image
          src="/blogs&user (15).png"
          alt="Byte Uprise Logo"
          width={95}
          height={60}
          className="p-2"
          priority
        />

        {/* Search Bar */}
        <div className="relative flex-1 max-w-lg mx-auto w-full mr-[50px]">
          <input
            type="text"
            placeholder="Search anything...."
            className="w-full px-4 py-2 pr-10 rounded-full bg-white text-gray-900 focus:outline-none"
          />
          <Search
            className="absolute right-3 top-2.5 text-gray-500"
            size={20}
          />
        </div>

        {/* Icons Section */}
        <div className="flex items-center space-x-4">
          <Bell className="text-[#8C52FF] cursor-pointer" />
          <Settings className="text-[#8C52FF] cursor-pointer" />
          <Image
            src="/blogs&user (12).jpg"
            alt="User Profile"
            width={40}
            height={40}
            className="rounded-full"
            priority
          />
        </div>
      </nav>

      {/* Navbar Menu */}
      <div className="w-full max-w-6xl mx-auto bg-[#37393A] p-2 space-y-1">
        <div className="flex flex-wrap justify-center sm:justify-between gap-1">
          {menuItems.slice(0, 5).map((item, index) => (
            <div
              key={index}
              className={`px-8 py-2 rounded-md text-sm sm:text-lg font-semibold ${
                index === 7 ? "bg-[#8C52FF] " : "hover:bg-gray-700"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center sm:justify-between gap-1">
          {menuItems.slice(5).map((item, index) => (
            <div
              key={index}
              className={`px-8 py-2 rounded-md text-sm sm:text-lg font-semibold ${
                index === 3 ? "bg-[#8C52FF] " : "hover:bg-gray-700"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Profile Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between mt-10 items-center w-full px-4 gap-4">
        {/* Profile Info */}
        <div className="flex items-center gap-2">
          <p className="text-xl font-semibold">Ticket Management</p>
        </div>

        {/* Buttons Section */}
        <div className="flex flex-wrap justify-center md:justify-end gap-4">
          <button className="flex items-center rounded-full border border-[#8C52FF] px-8 py-2 text-white hover:bg-black transition-colors duration-300 bg-[#8C52FF]">
            Generate Reports
          </button>

          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="flex items-center rounded-full border border-[#8C52FF] px-8 py-2 text-white hover:bg-black transition-colors duration-300"
          >
            <FaUserPlus className="text-[#8C52FF] cursor-pointer mr-2" />
            <span className="text-[#8C52FF]">Assign Tickets</span>
          </button>
        </div>
      </div>

      {/* ✅ Card Component Render */}
      <Card />
    </div>
  );
}
