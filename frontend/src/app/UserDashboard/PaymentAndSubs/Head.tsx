"use client";
import React from "react";
import { MouseEvent } from "react";
import { TiArrowSync } from "react-icons/ti";
import { FaFileAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";


export default function Head() {
  const Data = [
    {
      totalAmt: "Total Paid",
      amount: "$2,459.00",
      time: "This month",
    },

    {
        totalAmt: "Active Subscriptions ",
        amount: "3",
        time: "Plans",
      },
  
      {
        totalAmt: "Next Payment",
        amount: "$899.00",
        time: "Due in 15 days",
      },
  ];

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
    <div className="bg-black text-white lg:px-6 overflow-x-hidden pb-10">
      {/* LOGO & BRANDNAME */}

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
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto px-6">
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
        <div className=" w-[100%] lg:h-[40px] bg-[#3D3D3D] rounded-[20px] mt-10">
        <ul className="flex flex-wrap justify-center gap-4 p-2 ">
            <a href="/UserDashboard/Dashboard">
            <li>DASHBOARD</li></a>
            <a href="/UserDashboard/Internships">
            <li>INTERNSHIP</li></a>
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
            <li className="bg-[#8C52FF] rounded-full px-3 ">PAYMENT & SUBSCRIPTION</li>
            </a>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap mt-10 items-center justify-center lg:gap-[18rem] gap-[5rem] ">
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
          <div>
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              <TiArrowSync className="inline-block mb-1" /> Manage Subscription
            </button>
          </div>

          {/*View Invoices*/}
          <div>
            <button className="rounded-full border border-[#8C52FF] px-8 py-2 text-start hover:bg-[black] transition-colors duration-300 bg-[#8C52FF]">
              <FaFileAlt className="inline-block mb-1 text-white" /> View
              Invoices
            </button>
          </div>

          {/* ICONS  */}
          <div className="flex gap-8">
            <FaBell className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
            <IoSettingsSharp className="text-[#8C52FF] text-[40px] hover:cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-10 flex-wrap justify-center px-4">
  {Data.map((item, index) => (
    <div key={index} className="h-auto w-full lg:w-[32%] bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] rounded-[10px]">
      <div className="flex justify-between pt-5 pl-6 pr-6">
        <div>
          <p>{item.totalAmt}</p>
          <p className="text-[32px] font-bold">{item.amount}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#8C52FF]">{item.time}</p>
        </div>
      </div>
    </div>
  ))}
</div>

    </div>
  );
}
