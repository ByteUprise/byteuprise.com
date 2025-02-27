"use client";
import React from "react";
import { MouseEvent } from "react";
import Image from "next/image";
import { FaRegBookmark } from "react-icons/fa";
<FaRegBookmark />
export default function Learning() {
  const data = [
    {
      image: "/images/i-3.png",
      topic: "Video Tutorial",
      title: "Modern JavaScript Fundamentals",
      description:
        "Master the core concept of JavaScript with practical examples.",
      time:"2.5 hours"  
      
    },

    {
      image: "/images/i-4.png",
      topic: "Article",
      title: "Responsive Web Design Guide",
      description: "Learn to create websites that work on any device.",
      time:"15 min"  
      
    },

    {
      image: "/images/i-5.png",
      topic: "Exercise",
      title: "Data Visualization with D3.js",
      description: "Create Interactive data visualization for the web.",
      time:"4 exercise"  
      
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

  // Define background colors for each topic
  const backgroundColors = ["#8C52FF", "#25DD1B", "#FB0D0D"];

  return (
    <div className="bg-black text-white lg:pl-16 lg:pr-16 pb-20 md:pl-16 md:pr-16 sm:pl-16 sm:pr-16 pl-[20px] pr-[20px]">
      <div className="flex flex-wrap justify-center lg:gap-[18rem] gap-8 mt-20 item-center mb-10">
        <div>
          <h2 className="lg:text-[32px] text-[32px]">Learning Materials</h2>
        </div>

        <div className="flex gap-4 mt-3 flex-wrap justify-center">
          <div className="h-[35px] w-[150px] bg-[#6B7280] rounded-[10px] text-center p-1">
            All Level
          </div>
          <div className="h-[35px] w-[150px] bg-[#6B7280] rounded-[10px] text-center p-1">
            All Format
          </div>
          <div className="h-[35px] w-[150px] bg-[#6B7280] rounded-[10px] text-center p-1">
            All Duration
          </div>
        </div>
      </div>
      {/* Flex container for each item */}
      <div className="flex flex-wrap justify-center gap-6 ">
        {data.map((item, index) => {
          // Get background color for the topic based on index
          const topicBgColor = backgroundColors[index] || "#8C52FF"; // Default to purple if no color defined

          return (
            <div
              key={index}
              className="h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF]  w-full lg:w-[350px]"
            >
              <div className="flex justify-center">
                <Image
                  src={item.image}
                  height={200}
                  width={350}
                  className="h-[200px] w-[100%] rounded-t-lg"
                  alt={item.title}
                />
              </div>

              <div
                className="h-[30px] w-[120px] flex justify-center rounded-full items-center ml-6 mt-2"
                style={{ backgroundColor: topicBgColor }} // Dynamically set the background color for the topic
              >
                <p className="text-[14px]">{item.topic}</p>
              </div>

              <div className="mt-4">
                <p className="pl-6 pt-4 font-bold">{item.title}</p>
                <p className="pl-6 text-[14px]">{item.description}</p>
              </div>

              <div className="flex justify-between items-center px-6 mt-5 mb-5">
                <p className="text-[14px]">{item.time}</p>
                <FaRegBookmark  className="text-[#8C52FF]"/>

              </div>


            </div>
          );
        })}
      </div>
    </div>
  );
}
