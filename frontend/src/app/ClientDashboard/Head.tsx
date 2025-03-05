"use client";
import React from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";

export default function Head() {
  return (
    <div className="bg-black text-white lg:px-6 overflow-x-hidden pb-10">
      <div className="flex flex-wrap justify-between items-center h-auto w-full  md:px-8 ">
        <div className="flex justify-center md:justify-start w-full md:w-auto ">
          <Image
            src="/images/i-1.png"
            height={90}
            width={100}
            className="h-[90px] w-[100px]"
            alt="image"
            priority
          />
        </div>
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto px-5 lg:px-0 md:px-0 sm:px-0">
          <div className="relative">
            <input
              placeholder="Search anything...."
              className="py-3 rounded-[10px] lg:w-[500px] w-[300px] md:w-[400px] sm:w-[400px] text-[12px] text-gray-500 text-center focus:border-none focus:outline-none "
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
          <div className="mt-3 md:mb-4 sm:mb-4 mb-4 ">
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
      <div className="pl-4 pr-4 lg:px-10">
        <div className="w-full h-auto bg-[#3D3D3D] rounded-[20px] mt-10 py-2 lg:py-0 px-1">
          <ul className="flex flex-wrap  lg:justify-between justify-center md:justify-between  gap-4 ">
            <li>
              <div className="bg-[#8C52FF] rounded-full px-2 py-1">
                DASHBOARD
              </div>
            </li>
            <li className="pt-1">
              <div>SERVICES</div>
            </li>
            <li className="pt-1">
              <div>HIRING</div>
            </li>
            <li className="pt-1">
              <div>PROJECT</div>
            </li>
            <li className="pt-1">
              <div>RESOURCES</div>
            </li>
            <li className="pt-1">
              <div>BLOGS</div>
            </li>
            <li className="pt-1">
              <div>PAYMENTS</div>
            </li>

            <li className="pt-1">
              <div>SUPPORT</div>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center justify-center lg:justify-between gap-[5rem] lg:px-10">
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
