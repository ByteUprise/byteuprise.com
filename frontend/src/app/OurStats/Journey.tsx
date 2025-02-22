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
    <div className="bg-black text-white lg:pl-32 lg:pr-32 pb-10 h-[1300px] md:pl-16 md:pr-16 pl-[10px] pr-[10px]">
      <h1 className="text-center font-bold lg:text-[50px] text-[40px] pb-20 pt-10">
        Our Journey
      </h1>

      {/* Container for stacked divs */}
      <div className="flex flex-col ">
        {data.map((item, idx) => (
          <div key={idx} className="relative">
            {/* Content area */}
            <div className="relative h-[300px] w-full border border-white rounded-[10px] overflow-hidden">
              {/* Left side Content */}
              <div className="flex h-full">
                <div className="flex-1 p-4 z-20 lg:z-0 md:z-0 sm:z-0">
                  <h1 className="lg:text-[40px] text-[32px] font-bold">
                    {item.Title}
                  </h1>
                  <p className="lg:text-[24px] text-[16px] pt-2">
                    {item.Description}
                  </p>
                </div>

                {/* Right side Image */}
                <div className="flex-1 p-4 flex justify-center mt-2">
                  <Image
                    src={item.image}
                    className="lg:h-[250px] lg:w-[400px] h-[200px] z-10 "
                    alt="Journey"
<<<<<<< Updated upstream
                    width={400}
                    height={250}
=======
                    width={50}
                    height={50}
>>>>>>> Stashed changes
                  />
                </div>
              </div>

              {/* Red Background for the bottom 40% */}
              <div className="absolute bottom-0 left-0 w-full h-[40%] bg-[#212121] rounded-b-[10px] flex items-center">
                <p className="lg:text-[85px] text-[32px] pl-4">{item.Year}</p>
              </div>
            </div>

            {/* Down Arrow */}
            {idx < data.length - 1 && (
              <div className="flex justify-center mt-0">
                <GoArrowDown size={50} className="text-white " />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
