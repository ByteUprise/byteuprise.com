"use client";
import React from "react";
import { MouseEvent } from "react";
import { IoSearch } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";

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
    <div className="bg-black text-white lg:px-6  overflow-x-hidden pb-10">
      {/* LOGO & BRANDNAME */}

 <div className="flex flex-wrap justify-between items-center h-auto w-full  md:px-8  ">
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
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto pl-10 lg:pl-0 md:pl-0 sm:pl-0 px-6">
          <div className="relative">
            <input
              placeholder="Search anything...."
              className="py-3  lg:w-[500px] md:w-[400px] w-[300px] text-[12px] text-gray-500 text-start pl-4 focus:border-none focus:outline-none rounded-full"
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
        <div className=" w-full h-auto bg-[#3D3D3D] rounded-[20px] mt-10">
        <ul className="flex flex-wrap justify-evenly gap-4 p-2 ">
            <a href="/UserDashboard/Dashboard">
            <li>DASHBOARD</li></a>
            <a href="/UserDashboard/Internships">
            <li>SERVICES</li></a>
            <a href="/UserDashboard/Hiring">
            <li>PROJECT</li></a>
            <a href="/UserDashboard/Training&skills">
            <li>RESOURCES</li>
            </a>
            <a href="/UserDashboard/ResourceAndLearning">
            <li  className="bg-[#8C52FF] rounded-full px-3 ">BLOGS</li>
            </a>
            <a href="/UserDashboard/BlogsAndInsights">
            <li>PAYMENTS</li>
            </a>
            <a href="PaymentsAndSubs">
            <li>SUPPORT</li>
            </a>
          </ul>
        </div>
      </div>


    </div>
  );
}
