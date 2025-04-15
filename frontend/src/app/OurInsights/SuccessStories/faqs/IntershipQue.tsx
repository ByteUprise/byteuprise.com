"use client";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

export default function IntershipQue() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null); // state with type annotation

  // Function to toggle specific dropdown
  const handleDropdownToggle = (id: string) => {
    // Explicitly setting type for 'id'
    setOpenDropdown(openDropdown === id ? null : id); // Toggle the dropdown
  };

  return (
    <div className="px-[20px] md:px-[105px] mt-16">
      <h1 className="text-center lg:text-[70px] md:text-[60px] text-[40px] pt-20 font-bold">Frequently Asked Questions</h1>
      <p className="text-center pt-8 lg:text-[24px] md:text-[24px] text-[16px] text-gray-500">Answer to your most common queries</p>

      <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] md:text-4xl pt-20 pb-4">Internship</h2>

      {/* DIV1 */}
      <div className="flex justify-center   mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown1")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              What is the duration of internship?
            </p>
            <span>
              <IoIosArrowDown
                className={`text-[30px] text-[#8C52FF] transform ${
                  openDropdown === "dropdown1" ? "rotate-180" : ""
                } transition-all`}
              />
            </span>
          </summary>

          {/* Dropdown content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openDropdown === "dropdown1" ? "h-[180] sm:h-[140px] md:h-[140px] lg:h-[140px] " : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown1" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600">
            Our internships are designed to last for 1 month. Each batch starts at the beginning or middle of the month and concludes at the start or mid of the following month, respectively. This compact duration allows you to gain valuable experience and skills in a focused timeframe.
            </p>
          </div>
        </div>
      </div>

      {/* DIV2 */}
      <div className="flex justify-center   mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown2")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              What is the Criteria for Selection?
            </p>
            <span>
              <IoIosArrowDown
                className={`text-[30px] text-[#8C52FF] transform ${
                  openDropdown === "dropdown2" ? "rotate-180" : ""
                } transition-all`}
              />
            </span>
          </summary>

          {/* Dropdown content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openDropdown === "dropdown2" ? "h-[180] sm:h-[140px] md:h-[140px] lg:h-[140px] " : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown2" ? "10px 15px" : "0px",
            }}
          >
            <hr className="border border-black"/>
            <p className="text-lg text-gray-600">
            We believe in giving opportunities to those who are eager to develop their skills and expand their knowledge. So if you&apos;re passionate about learning and ready to take on new challenges, you&apos;re exactly the kind of intern we&apos;re looking for.

            </p>
          </div>
        </div>
      </div>

      {/* DIV3 */}
      <div className="flex justify-center   mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown3")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              When does the internships start?
            </p>
            <span>
              <IoIosArrowDown
                className={`text-[30px] text-[#8C52FF] transform ${
                  openDropdown === "dropdown3" ? "rotate-180" : ""
                } transition-all`}
              />
            </span>
          </summary>

          {/* Dropdown content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openDropdown === "dropdown3" ? "h-[180] sm:h-[140px] md:h-[140px] lg:h-[140px] " : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown3" ? "10px 15px" : "0px",
            }}
          >
            <hr className="border border-black" />
            <p className="text-lg text-gray-600">
            Our internships start at the beginning or middle of each month, giving you the flexibility to choose a schedule that suits you.
            </p>
          </div>
        </div>
      </div>

      {/* DIV4*/}
      <div className="flex justify-center   mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown4")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              is the internship offline or online?
            </p>
            <span>
              <IoIosArrowDown
                className={`text-[30px] text-[#8C52FF] transform ${
                  openDropdown === "dropdown4" ? "rotate-180" : ""
                } transition-all`}
              />
            </span>
          </summary>

          {/* Dropdown content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openDropdown === "dropdown4" ? "h-[180] sm:h-[140px] md:h-[140px] lg:h-[140px] " : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown4" ? "10px 15px" : "0px",
            }}
          >
            <hr className="border border-black" />
            <p className="text-lg text-gray-600">
              All Our internship are conducted in virtual mode(online).
            </p>
          </div>
        </div>
      </div>

      {/* DIV5 */}
      <div className="flex justify-center   mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown5")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              Is there any fees for the internship?
            </p>
            <span>
              <IoIosArrowDown
                className={`text-[30px] text-[#8C52FF] transform ${
                  openDropdown === "dropdown5" ? "rotate-180" : ""
                } transition-all`}
              />
            </span>
          </summary>

          {/* Dropdown content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openDropdown === "dropdown5" ? "h-[180] sm:h-[140px] md:h-[140px] lg:h-[140px] " : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown5" ? "10px 15px" : "0px",
            }}
          >
            <hr className="border border-black" />
            <p className="text-lg text-gray-600">
              The internship is completly free.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
