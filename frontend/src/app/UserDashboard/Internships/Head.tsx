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
              className="py-3 rounded-[10px] lg:w-[500px] md:w-[400px] w-[300px] text-[12px] text-gray-500 text-center focus:border-none focus:outline-none"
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
        <ul className="flex flex-wrap justify-center gap-4 p-2 ">
            <a href="/UserDashboard/Dashboard">
            <li>DASHBOARD</li></a>
            <a href="/UserDashboard/Internships">
            <li className="bg-[#8C52FF] rounded-full px-3 ">INTERNSHIP</li></a>
            <a href="/UserDashboard/Hiring">
            <li>HIRING</li></a>
            <a href="/UserDashboard/Training&skills">
            <li>TRAINING & SKILLS</li>
            </a>
            <a href="/UserDashboard/ResourceAndLearning">
            <li>RESOURCES & LEARNING</li>
            </a>
            <a href="/UserDashboard/BlogsAndInsights">
            <li>BLOG & INSIGHTS</li>
            </a>
            <a href="PaymentsAndSubs">
            <li>PAYMENT & SUBSCRIPTION</li>
            </a>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center  lg:justify-between justify-center lg:gap-[5rem] gap-[3rem] lg:px-10">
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

        {/*  Buttons */}

        <div className="flex gap-2 flex-wrap justify-center sm:mt-6 lg:mt-0  mt-6">
          <div>
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              <IoSearch className="inline-block mb-1" /> Explore Internships
            </button>
          </div>

          {/*View Invoices*/}
          <div className="flex   justify-center items-center">
  <button className="flex items-center rounded-full border border-[#8C52FF] px-8 py-2 text-white hover:bg-[black] transition-colors duration-300 bg-[#8C52FF]">
    <Image src="/images/im-9.png" height={25} width={20} className="h-[25px] w-[20px] mr-2" alt="image" />
    View Applied
  </button>
</div>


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
