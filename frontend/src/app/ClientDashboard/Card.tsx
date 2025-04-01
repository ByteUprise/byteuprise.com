"use client";
import React from "react";
import { MouseEvent } from "react";
import "../../components/Buttons/Button.css";
import Image from "next/image";
import { FaRocket } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import { FaFileInvoiceDollar } from "react-icons/fa";
export default function Card() {
  const data = [
    {
      title: "Ongoing Services",
      count: "3",
      image: <FaRocket className="w-8 h-8"/>,
      clr:'bg-[#8C52FF]'
    },

    {
      title: "Completed Services",
      count: "5",
      image: <TiTick className="bg-white text-[#22C55E] rounded-full w-8 h-8"/>,
      clr:'bg-[#22C55E]'
    },

    {
      title: "Pending invoices",
      count: "1",
      image: <FaFileInvoiceDollar className="w-8 h-8" />,
      clr:'bg-[#EAB308]'
    },
  ];


  const RecentActivity = [
    {
      title: "UI/UX Design Service Request",
      button1:'In Progress',
      bt1clr:'bg-[#EAB308]',
      listclr:'bg-[#8C52FF]',
      button2:'View Details',
      description:'Requested a complete redesign for the mobile app interface',
      time: "2 hours ago",
    },
    {
        title: "Project Milestone Completed",
        button1:'Completed',
        bt1clr:'bg-[#22C55E]',
        listclr:'bg-[#22C55E]',
        button2:'View Details',
        description:'Requested a complete redesign for the mobile app interface',
        time: "Yesterday",
      },
      {
        title: "Project Milestone Completed",
        button1:'Upcoming',
        bt1clr:'bg-[#3B82F6]',
        listclr:'bg-[#3B82F6]',
        button2:'Join Meeting',
        description:'Requested a complete redesign for the mobile app interface',
        time: "2days ago",
      },
      {
        title: "Project Milestone Completed",
        button1:'Important',
        bt1clr:'bg-[#EF4444]',
        listclr:'bg-[#EF4444]',
        button2:'Read More',
        description:'Requested a complete redesign for the mobile app interface',
        time: "3days ago",
      },
  ];

 
  const buttonContent = [
    {
      text: "Request New Services",
      image: "/images/D10.png",
    },

    {
      text: "View All Services",
      image: "/images/D11.png",
    },

    {
      text: "Check Invoices",
      image: "/images/D12.png",
    },
    {
        text:"Contact Support",
        image:'/images/D12.png',
    }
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
    <div className="bg-black text-white pb-20 lg:px-16 md:px-16 sm:px-16 px-[16px]">
      <section>
        <div className=" flex flex-wrap justify-center gap-4 items-center ">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 h-auto w-full lg:w-[360px]  rounded-[10px]"
            >
              <div className="flex item-center gap-4   px-4 py-4">
                <div className={`rounded-2xl px-6 flex justify-center items-center ${item.clr}`}>{item.image}</div>
                <div>
                  <p>{item.title}</p>
                  <p className="text-[40px] font-bold">{item.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>



      <section>
        <div className="flex flex-wrap justify-center item-center h-auto w-full pt-5 gap-3 ">
          <div className="w-full lg:w-[750px] h-auto">
            <div className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 lg:w-[740px] rounded-[15px] px-6 py-4">
              {/* RECENT ACTIVITY */}
              <div className="flex flex-col md:flex-row justify-between mb-6">
              <h2 className="text-[16px] font-bold mb-4 md:mb-0">Recent Activity</h2>
              <input type="text" className="bg-[#4B5563] text-[#FFFFFF] px-4 py-2" placeholder="search activities"></input>
              </div>
              <div className="flex flex-col gap-6">
              {
                RecentActivity.map((item,index)=>(
                    <div key={index} className="flex justify-between">
                        <div className="flex gap-8">
                        <div className="flex flex-col items-center">
                        <div className={`w-[10px] h-[10px] rounded-full ${item.listclr}`}></div>
                        <div className={`w-[2px] h-full ${item.listclr}`}></div>
                        </div>
                        <div>
                            <h3 className="font-bold mb-1">{item.title}</h3>
                            <p className="text-[16px] mb-1">{item.description}</p>
                            <div className="flex flex-col md:flex-row gap-4">
                            <button className={`rounded-full px-2 py-1 ${item.bt1clr}`}>{item.button1}</button>
                            <button className="bg-[#8C52FF] px-2 rounded-md py-1">{item.button2}</button>
                            </div>
                        </div>
                        </div>
                        <p>{item.time}</p>
                    </div>
                ))
              }
              </div>
            </div>
          </div>


          <div className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 lg:w-[360px] rounded-[15px]">
            <h3 className="px-5 pt-10 font-semibold">Quick Actions</h3>

            <div className="px-5 py-5">
              {buttonContent.map((item, index) => (
                <div key={index} className="flex justify-center mt-12">
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative  border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[14px] flex justify-center items-center gap-2 w-[300px]" // Added `flex` and `items-center` for alignment
                  >
                    <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[0%] hover:opacity-0 transition-all duration-300"></span>
                    {/* Image and Text aligned horizontally */}
                    <Image
                      src={item.image}
                      className="h-5 w-5"
                      alt="button icon"
                      height={20}
                      width={20}
                    />
                    {/* Image */}
                    <span>{item.text}</span> {/* Text */}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
