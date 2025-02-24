"use client";
import React from "react";
import { MouseEvent } from "react";
import { FaDownload } from "react-icons/fa6";
import { IoIosPlayCircle } from "react-icons/io";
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
    <div className="bg-black text-white lg:pl-16 lg:pr-16 lg:pt-20 pt-20 md:pt-40 sm:pt-40 overflow-x-hidden pb-20">
      {/* LOGO & BRANDNAME */}

      <div className="flex flex-wrap justify-evenly items-center ">
        <div>
          <Image
            src="/images/i-1.png"
            height={50}
            width={50}
            className="h-[150px] w-[150px]"
            alt='image'
          />
        </div>
        <div>
          <h1 className=" lg:text-[80px] text-[32px] font-bold">
            <span className="text-[#8C52FF]">&quot;</span>One Byte At A
            <span className="text-[#8C52FF] pl-1">Time</span>
            <span className="text-[#8C52FF]">&quot;</span>
          </h1>
        </div>
      </div>

      {/* NAVBAR */}

      <div className="pl-4 pr-4">
        <div className=" w-[100%] lg:h-[40px] bg-[#3D3D3D] rounded-[20px]">
          <ul className="flex flex-wrap justify-center gap-4 p-2">
            <li>DASHBOARD</li>
            <li>INTERNSHIP</li>
            <li>HIRING</li>
            <li>TRAINING & SKILLS</li>
            <li className="bg-[#8C52FF] rounded-full px-3 ">
              RESOURCES & LEARNING
            </li>
            <li>BLOG & INSIGHTS</li>
            <li>PAYMENT & SUBSCRIPTION</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center justify-center lg:gap-[14rem] gap-[5rem]">
        {/* Profile Info Section */}
        <div className="flex items-center gap-4">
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

        {/* Download Resources Button */}

        <div className="flex gap-8 flex-wrap justify-center">
          <div>
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              <FaDownload className="inline-block mb-2" /> Download Resources
            </button>
          </div>

          {/* View Webinar Button */}
          <div>
            <button className="rounded-full border border-[#8C52FF] px-8 py-2 text-start hover:bg-[black] transition-colors duration-300 bg-[#8C52FF]">
              <IoIosPlayCircle className="inline-block mb-1 text-white" /> View
              Webinar
            </button>
          </div>

          {/* ICONS  */}
          <div className="flex gap-8">
            <FaBell className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
            <IoSettingsSharp className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center lg:gap-[18rem] gap-8 mt-20 item-center">
        <div>
          <h2 className="lg:text-[40px] text-[32px]">Learning Materials</h2>
        </div>

        <div className="flex gap-4 mt-3 flex-wrap justify-center">
          <div className="h-[40px] w-[150px] bg-[#3D3D3D] rounded-[10px] text-center p-2">
            All Level
          </div>
          <div className="h-[40px] w-[150px] bg-[#3D3D3D] rounded-[10px] text-center p-2">
            All Format
          </div>
          <div className="h-[40px] w-[150px] bg-[#3D3D3D] rounded-[10px] text-center p-2">
            All Duration
          </div>
        </div>
      </div>
    </div>
  );
}
