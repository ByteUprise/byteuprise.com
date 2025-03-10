"use client";
import React, { MouseEvent } from "react";
import Image from "next/image";
import { IoPinSharp } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import TopCard from "./TopCard";

import "../../components/Buttons/Button.css";

export default function ClientDashboard() {
  const Activities = [
    {
      Title: "UI/UX Design Service Request",
      Description: "Requested a complete redesign for the mobile app interface",
      Status: "In Progress",
      info: "View Details",
      Time: "2 hours ago",
    },

    {
      Title: "Project Milestone Completed",
      Description: "Frontend Development phase completed for the dashboard",
      Status: "Completed",
      info: "View Details",
      Time: "Yesterday",
    },

    {
      Title: "Team Meeting Scheduled",
      Description: "Weekly progress review meeting with the design team",
      Status: "Upcoming",
      info: "Join Meeting",
      Time: "2 days ago",
    },

    {
      Title: "System Maintenance Notice",
      Description: "Scheduled maintenance window for server updates",
      Status: "Important",
      info: "Read More",
      Time: "3 days ago",
    },
  ];

  const buttonContent = [
    {
      text: "Request New Service",
      image: "/images/cl-4.png",
    },

    {
      text: "View All Services",
      image: "/images/cl-5.png",
    },

    {
      text: "Check Invoices",
      image: "/images/cl-6.png",
    },

    {
      text: "Contact Support",
      image: "/images/cl-7.png",
    },
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "30%";
    ripple.style.top = "1%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white pb-20 lg:px-6 md:px-16 sm:px-16 px-[16px]">
      <section>
        <TopCard />
      </section>

      <section>
        {/* FIRST DIV */}

        <div className="pb-20 ">
          <div className="flex flex-wrap justify-center item-center gap-4">
            <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[15px] w-full h-auto lg:w-[65%] py-2 px-2">
              <div className="flex justify-between px-2 py-2">
                <div>
                  <h1 className="text-[16px] font-bold ml-4">
                    Recent Activity
                  </h1>
                </div>
                <div className="relative">
                  <input
                    placeholder="Search activities"
                    className="focus:border-none focus: outline-none bg-[#4B5563] p-1 text-white text-center"
                  />
                  <IoSearchOutline className="absolute top-2 left-4" />
                </div>
              </div>

              <div>
                {Activities.map((item, index) => (
                  <div key={index} className="mt-5">
                    <div className="flex justify-between  ">
                      <div className="flex justify-start">
                        <div>
                          <IoPinSharp
                            className="text-[60px] "
                            style={{
                              color:
                                index === 0
                                  ? "#8C52FF"
                                  : index === 1
                                  ? "#22C55E"
                                  : index === 2
                                  ? "#3B82F6"
                                  : "#EF4444",
                            }}
                          />
                        </div>

                        <div>
                          <h3 className="text-[12px]">{item.Title}</h3>
                          <p className="text-[10px]">{item.Description}</p>
                          <div className="flex gap-4 py-2">
                            <div>
                              <p
                                className="text-[10px] px-2 py-[2px] rounded-full "
                                style={{
                                  backgroundColor:
                                    index === 0
                                      ? "#EAB308"
                                      : index === 1
                                      ? "#22C55E"
                                      : index === 2
                                      ? "#3B82F6"
                                      : "#EF4444",
                                }}
                              >
                                {item.Status}
                              </p>
                            </div>
                            <div className="bg-[#8C52FF] px-2 py-[2px] rounded-[3px]">
                              <p className="text-[10px]">{item.info}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] pr-4">{item.Time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECOND DIV */}

            <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[15px] w-full h-auto lg:w-[30%] mt-10 lg:mt-0 sm:mt-0 md:mt-0">
              <h3 className="px-5 pt-10 font-semibold mb-4">Quick Actions</h3>

              <div className="px-2 py-2 ">
                {buttonContent.map((item, index) => (
                  <div key={index} className="flex justify-center mt-4">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="group relative border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[14px] flex items-center gap-2" // Added `flex` and `items-center` for alignment
                      style={{
                        paddingLeft:
                          item.text === "Request New Service"
                            ? "50px"
                            : item.text === "View All Service"
                            ? "50px"
                            : "80px",
                        paddingRight:
                          item.text === "Check Invoices"
                            ? "90px"
                            : item.text === "Contact Support"
                            ? "80px"
                            : "80px",
                        marginBottom: "20px",
                      }}
                    >
                      <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[0%] hover:opacity-0 transition-all duration-300"></span>
                      {/* Image */}
                      <Image
                        src={item.image}
                        className="h-5 w-5"
                        alt="button icon"
                        height={20}
                        width={20}
                        style={{
                          height: index === 0 ? "15px" : "20px",
                          width: index === 0 ? "15px" : "20px",
                        }}
                      />
                      {/* Text */}
                      <span
                        style={{
                          color: index === 0 ? "white" : "",
                        }}
                      >
                        {item.text}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
