import React from "react";
import { GoArrowDown } from "react-icons/go";
import Image from "next/image";

export default function Journey() {
  const data = [
    {
      Title: "ByteUprise Founded",
      Description:
        "Started our journey with a vision to transform the digital landscape",
      Year: "2019",
      image: "/images/s-9.png",
    },
    {
      Title: "First 50 Clients",
      Description: "Achieved our first milestone of 50 satisfied clients",
      Year: "2020",
      image: "/images/s-9.png",
    },
    {
      Title: "Global Expansion",
      Description: "Extended our services to international markets.",
      Year: "2021",
      image: "/images/s-9.png",
    },
  ];

  return (
    <div className="bg-black text-white lg:pl-28 lg:pr-28 pb-10 h-auto md:pl-16 md:pr-16 px-4">
<<<<<<< HEAD
      <h1 className="text-center font-bold lg:text-[60px] text-[33px] pb-20 pt-10">
=======
      <h1 className="text-center font-bold lg:text-[60px] md:text-[50px] text-[32px] pb-20 pt-10">
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
        Our Journey
      </h1>

      {/* Container for stacked divs */}
      <div className="flex flex-col items-center">
        {data.map((item, idx) => (
          <div key={idx} className="relative w-[95%] max-w-[1500px]">
            {/* Content area */}
            <div className="relative sm:h-[350px] h-[480px] w-full border border-white rounded-[10px] overflow-hidden">
              
              {/* Image on top for mobile view */}
              <div className="sm:hidden flex justify-center pt-4">
                <Image
                  src={item.image}
                  className="h-[200px] w-auto object-contain"
                  alt="Journey"
                  width={450}
                  height={300}
                />
              </div>

              {/* Title and Description */}
              <div className="sm:hidden flex flex-col items-center text-center px-6 pt-4">
                <h1 className="text-[22px] font-bold">{item.Title}</h1>
                <p className="text-[16px] pt-2">{item.Description}</p>
              </div>

              {/* Left side Content (Visible in Desktop) */}
              <div className="hidden sm:flex h-full flex-row">
                <div className="flex-1 p-4">
                  <h1 className="lg:text-[36px] text-[24px] font-bold">
                    {item.Title}
                  </h1>
                  <p className="lg:text-[22px] text-[16px] pt-2">
                    {item.Description}
                  </p>
                </div>

                {/* Right side Image (Hidden in mobile) */}
                <div className="flex-1 relative justify-end items-end sm:items-center pr-4 pb-10 sm:pb-0 hidden sm:flex">
                  <Image
                    src={item.image}
                    className="lg:h-[300px] lg:w-[450px] 
                               sm:h-[270px] h-[220px] w-auto object-contain z-20"
                    alt="Journey"
                    width={450}
                    height={300}
                  />
                </div>
              </div>

              {/* Background for bottom section */}
              <div className="absolute bottom-0 left-0 w-full h-[30%] sm:h-[40%] bg-[#212121] rounded-b-[10px] flex items-center z-10">
                <p className="lg:text-[70px] text-[28px] pl-4">
                  {item.Year}
                </p>
              </div>
            </div>

            {/* Down Arrow */}
            {idx < data.length - 1 && (
              <div className="flex justify-center mt-4 sm:mt-6">
                <GoArrowDown size={30} className="text-white sm:size-[40px]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
