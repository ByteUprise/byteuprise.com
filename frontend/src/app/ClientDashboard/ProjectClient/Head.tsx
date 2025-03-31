"use client";
import React from "react";
import { MouseEvent } from "react";
import { IoSearch } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";
import "./CustomBullet.css";
import { GoGraph } from "react-icons/go";
import { FaFolderOpen } from "react-icons/fa";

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
              className="py-3 rounded-full lg:w-[500px] md:w-[400px] w-[300px] text-[12px] text-gray-500  focus:border-none focus:outline-none pl-4"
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
          <ul className="flex flex-wrap justify-center lg:gap-16 gap-4 md:gap-8 p-2 ">
          <a href="/ClientDashboard/">
            <li>
              <div className="pt-1">
                DASHBOARD
              </div>
            </li>
            </a>
            <a href="/ClientDashboard/serviceclient">
            <li className="pt-1">
              <div>SERVICES</div>
            </li>
            </a>
            <a href="/ClientDashboard/Hiring">
            <li className="pt-1">
              <div >HIRING</div>
            </li>
            </a>
            <a href="/ClientDashboard/ProjectClient">
            <li className="pt-1">
              <div className="bg-[#8C52FF] rounded-full px-2 py-1">PROJECT</div>
            </li>
            </a>
            <a href="/ClientDashboard/Resources">
            <li className="pt-1">
              <div>RESOURCES</div>
            </li>
            </a>
            <a href="/ClientDashboard/Blogs">
            <li className="pt-1">
              <div>BLOGS</div>
            </li>
            </a>
            <a href="/ClientDashboard/Payments">
            <li className="pt-1">
              <div>PAYMENTS</div>
            </li>
            </a>
            <a href="/ClientDashboard/SupportClient">
            <li className="/ClientDashboard/SupportClient">
              <div >SUPPORT</div>
            </li>
            </a>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center  lg:justify-between justify-center lg:gap-[5rem] gap-[3rem] lg:px-10">
        {/* Profile Info Section */}
        <div className="flex items-center gap-2">

        <div>
  <p className="font-semibold text-[24px]">E-Commerce Platform Redesign</p>
  <div className="flex gap-4  ">
    <p className="pt-3 font-thin text-[16px]">Project ID: PRJ-2024-001</p>
    <ul className="flex ml-4">
      <div>
      <li className="custom-bullets list-disc "></li>
      </div>
      <div>
      <li className="  mt-3">Active</li>
      </div>
    </ul>
  </div>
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
              <GoGraph  className="inline-block mb-1" /> View Project Overview
            </button>
          </div>

          {/*View Invoices*/}
          <div className="flex   justify-center items-center ">
  <button className="flex items-center rounded-full border border-[#8C52FF] px-8 py-2 text-white hover:bg-[black] transition-colors duration-300 bg-[#8C52FF] ">
  <FaFolderOpen className="text-[20px] mr-1 " />
    View Applied
  </button>
</div>


       
         
        </div>
      </div>
    </div>
  );
}
