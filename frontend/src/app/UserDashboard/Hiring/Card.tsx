import React from "react";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";

export default function Card() {
  const data = [
    {
      title: "Total Applications",
      count: "24",
      image: "/images/D13.png",
    },

    {
      title: "Pending",
      count: "8",
      image: "/images/D14.png",
    },

    {
      title: "Shortlisted",
      count: "3",
      image: "/images/D15.png",
    },
  ];

  return (
    <div className="bg-black text-white lg:px-16 pb-5 md:px-16 sm:px-16 px-[20px]">
      <section>
        <div className=" flex flex-wrap justify-center gap-6 items-center ">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 h-auto w-full lg:w-[360px]  rounded-[10px]"
            >
              <div className="flex lg:justify-start justify-center item-center   px-4 py-4 gap-2">
                <div className="h-[60px] w-[60px] rounded-full flex justify-center items-center">
                  <Image
                    src={item.image}
                    height={40}
                    width={40}
                    className="h-[40px] w-[40px]"
                    alt="image"
                  />
                </div>
                <div>
                  <p className="text-[20px]">{item.title}</p>
                  <p className="text-[40px] font-bold">{item.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="w-full h-auto border border-gray-500 mt-5 rounded-[10px] relative">
        <input
          className="w-full h-auto bg-[#1F2937] text-white-500 px-8 py-2 rounded-[10px] focus:border-none focus:outline-none "
          placeholder="Seach job,companies or locations"
        />
        <IoSearch className="absolute left-2 top-3 text-white" />
      </div>

      <div className="flex flex-wrap gap-4 lg:justify-start md:justify-start sm:justify-start justify-center mt-4">
        <div className="bg-[#1F2937] h-auto w-[100px] px-4 py-2 rounded-[5px] flex justify-center items-center">
          <p>All Roles</p>
        </div>

        <div className="bg-[#1F2937] h-auto w-[150px] px-4 py-2 rounded-[5px] flex justify-center items-center">
          <p>All Locations</p>
        </div>

        <div className="bg-[#1F2937] h-auto w-[150px] px-4 py-2 rounded-[5px] flex justify-center items-center">
          <p>All Types</p>
        </div>

        <div className="flex gap-2 h-auto w-[150px] px-4 py-2 rounded-[5px]  justify-center items-center bg-[#8C52FF]">
          <div>
            <Image
              src="/images/D16.png"
              height={20}
              width={20}
              className="h-[20px] w-[20px]"
              alt="image"
            />
          </div>
          <p>All Filter</p>
        </div>
      </div>
    </div>
  );
}
