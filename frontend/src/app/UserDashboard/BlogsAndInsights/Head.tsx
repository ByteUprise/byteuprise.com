"use client";
import React from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import Image from "next/image";
// import Cardss from "./Cardss"; 


export default function Head() {
  

  return (
    <div className="bg-black text-white lg:pl-16 lg:pr-16 lg:pt-20 pt-20 md:pt-40 sm:pt-40 overflow-x-hidden pb-10">
      {/* LOGO & BRANDNAME */}

      <div className="flex flex-wrap justify-evenly items-center ">
        <div>
          <Image
            src="/images/i-1.png"
            height={50}
            width={50}
            className="h-[150px] w-[150px]"
            alt="image"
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
            <li >
              RESOURCES & LEARNING
            </li>
            <li>BLOG & INSIGHTS</li>
            <li className="bg-[#8C52FF] rounded-full px-3 ">PAYMENT & SUBSCRIPTION</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center justify-between max-w-7xl md:ml-8">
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

        {/*  Buttons */}

        <div className="flex gap-8 flex-wrap justify-center">
          
          {/* ICONS  */}
          <div className="flex gap-8">
            <FaBell className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
            <IoSettingsSharp className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
          </div>
        </div>
      </div>

     {/* <Cardss/> */}

    </div>
  );
}
