"use client";
import React from "react";
import { MouseEvent } from "react";
import { FiPlus } from "react-icons/fi";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";
import { IoSearch } from "react-icons/io5";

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
    <div className="bg-black text-white  overflow-x-hidden pb-10">
      <div className="flex flex-wrap justify-between items-center h-auto w-full  md:px-8 bg-[#292727]  ">
        <div className="flex justify-center md:justify-start w-full md:w-auto h-auto px-6 ">
          <Image
            src="/images/newLogo.png"
            height={90}
            width={100}
            className="h-[90px] w-[100px]"
            alt="image"
            priority
          />
        </div>
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto px-6">
          <div className="relative lg:mt-0 mt-2">
            <input
              placeholder="Search anything...."
              className="py-3 rounded-[10px] lg:w-[500px] w-[300px] md:w-[400px] sm:w-[400px] text-[12px] text-gray-500 text-center focus:border-none focus:outline-none"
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

      <div className="pl-4 pr-4 mt-20 lg:mx-16 mx-2">
  <div className="w-full h-auto bg-[#3D3D3D]">
    <ul className="flex flex-wrap item-center lg:p-0 p-2 md:gap-4 sm:gap-4 gap-6 lg:gap-0 justify-between">
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%]  text-center">
        <div className="bg-[#8C52FF]  text-white py-2 h-auto w-full px-2">DASHBOARD</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >USER MANAGEMENT</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div>INTERNSHIP & JOB</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >SERVICES</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div>TRAINING & SKILLS</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >RESOURCES</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >PAYMENTS</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >ANALYTICS</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div>SUPPORT</div>
      </li>
      <li className="lg:w-[20%] md:w-[30%] sm:w-[45%] pt-2 text-center">
        <div >SETTINGS</div>
      </li>
    </ul>
  </div>
</div>

      <div className="flex flex-wrap mt-10 items-center justify-center lg:justify-between lg:gap-[5rem] md:gap-[5rem] sm:gap-[5rem] gap-4 lg:px-20 px-1 ">
        {/* Profile Info Section */}
        <div className="flex items-center gap-2">
          <div>
            <Image
              src="/images/i-2.png"
              alt="Profile"
              className="rounded-full w-16 h-16"
              height={64}
              width={64}
              priority
            />
          </div>
          <div>
            <p className="font-semibold">Sarah Johnson</p>
            <p>Student ID: STU2024789</p>
          </div>
        </div>

        {/*  Buttons */}

        <div className="flex gap-8 flex-wrap justify-center">


          {/* ICONS  */}
          <div className="flex gap-8">
            <FaBell className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
            <IoSettingsSharp className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
