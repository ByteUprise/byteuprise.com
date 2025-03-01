"use client";
import React from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";

export default function Head() {
  return (
    <div className="bg-black text-white lg:pl-16 lg:pr-16 overflow-x-hidden pb-10">
      <div className="flex flex-wrap justify-between items-center h-auto w-full px-4 md:px-8">
        <div className="flex justify-center md:justify-start w-full md:w-auto">
          <Image
            src="/images/i-1.png"
            height={100}
            width={100}
            className="h-[100px] w-[100px]"
            alt="image"
          />
        </div>
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto">
          <div className="relative">
            <input
              placeholder="Search anything...."
              className="px-40 py-3 rounded-[10px] w-full md:w-auto text-[12px]"
            />
            {/* Positioned the icon inside the input box */}
            <div className="h-[30px] w-[30px] rounded-[10px] border border-[#8C52FF] absolute right-2 top-1 flex justify-center items-center">
              <IoSearch className="text-[#8C52FF]" />
            </div>
          </div>

          <div className="flex gap-8 flex-wrap justify-center md:justify-start items-center md:pb-4 sm:pb-4 pb-4">
            {/* ICONS */}
            <div className="flex gap-8">
              <FaBell className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
              <IoSettingsSharp className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
            </div>
          </div>
          <div className="mt-2 md:mb-4 sm:mb-4 mb-4">
            <Image
              src="/images/i-2.png"
              alt="Profile"
              className="rounded-full w-12 h-12"
              height={48}
              width={48}
            />
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="pl-4 pr-4">
        <div className="w-[100%] lg:h-[40px] bg-[#3D3D3D] rounded-[20px] mt-10">
          <ul className="flex flex-wrap justify-center gap-4 p-2">
            <li>DASHBOARD</li>
            <li>INTERNSHIP</li>
            <li className="bg-[#8C52FF] rounded-full px-3">HIRING</li>
            <li>TRAINING & SKILLS</li>
            <li>RESOURCES & LEARNING</li>
            <li>BLOG & INSIGHTS</li>
            <li>PAYMENT & SUBSCRIPTION</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center justify-center lg:justify-between gap-[5rem]">
        {/* Profile Info Section */}
        <div className="flex items-center gap-2">
          <div>
            <Image
              src="/images/i-2.png"
              alt="Profile"
              className="rounded-full w-16 h-16"
              height={64}
              width={64}
            />
          </div>
          <div>
            <p className="font-semibold">Sarah Johnson</p>
            <p>Student ID: STU2024789</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-8 flex-wrap justify-center">
          {/* ICONS */}
          <div className="flex gap-8">
            <FaBell className="text-[#8C52FF] text-[35px] hover:cursor-pointer mt-2" />
            <IoSettingsSharp className="text-[#8C52FF] text-[35px] hover:cursor-pointer mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
