"use client";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

export default function ServiceQue() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null); // state with type annotation

  // Function to toggle specific dropdown
  const handleDropdownToggle = (id: string) => {
    // Explicitly setting type for 'id'
    setOpenDropdown(openDropdown === id ? null : id); // Toggle the dropdown
  };

  return (
    <div>
      <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] pt-40 pb-4">Services</h2>

      {/* DIV1 */}
      <div className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown1")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              How do I get started?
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
              openDropdown === "dropdown1"
                ? "h-[280px] sm:h-[140px] md:h-[140px] lg:h-[140px] "
                : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown1" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600 pb-4">
              Give us a call and we can talk to you about your project and
              needs. We will then work with you to prepare a scope of work
              detailing your unique project needs and timeline. Upon your
              approval, We will begin development by assigning a project manager
              , assembling a team for your project, and scheduling a project
              kickoff.
            </p>
          </div>
        </div>
      </div>

      {/* DIV2 */}
      <div className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown2")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              What is your turnaround time?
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
              openDropdown === "dropdown2"
                ? "h-[250px] sm:h-[140px] md:h-[140px] lg:h-[140px] "
                : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown2" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600">
              We understand time is of the essence , and that is why we have
              optimized our processes specifically for speed. We will work with
              you to understand your project need and provide you with an
              estimate of the fastest turnaround possible. We have turned around
              new projects in as little as one hour.
            </p>
          </div>
        </div>
      </div>

      {/* DIV3 */}
      <div className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown3")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              Can i trust ByteUprise to treat me fairly?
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
              openDropdown === "dropdown3"
                ? "h-[250px] sm:h-[140px] md:h-[140px] lg:h-[140px] "
                : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown3" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600">
              ByteUprise has clean record with the BBB , one that is completely
              absent of even a single complaint. We are focused on our client&apos;s
              total satisfaction and will do whatever it takes to exceed your
              expectations.
            </p>
          </div>
        </div>
      </div>

      {/* DIV4*/}
      <div className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown4")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              Who do i talk to if I have questions?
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
              openDropdown === "dropdown4"
                ? "h-[200px] sm:h-[140px] md:h-[140px] lg:h-[140px] "
                : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown4" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600">
              There will always be someone available to you , 24 hours a day. A
              project manager. with an up-to-the-minute project status is
              available to you around the clock. Please do not hesitate to call
              us. We are here to help you.
            </p>
          </div>
        </div>
      </div>

      {/* DIV5 */}
      <div className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]">
        <div className="bg-white text-black w-full rounded-[15px]">
          <summary
            className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
            onClick={() => handleDropdownToggle("dropdown5")}
          >
            <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
              I have more questions, what should i do?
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
              openDropdown === "dropdown5"
                ? "h-[200px] sm:h-[140px] md:h-[140px] lg:h-[140px] "
                : "h-0"
            }`}
            style={{
              padding: openDropdown === "dropdown5" ? "10px 15px" : "0px",
            }}
          >
            <hr  className="border border-black"/>
            <p className="text-lg text-gray-600">
              Visit Our Contact Us Page to get our contact information and call
              us at any time. Also feel free to leave us a message using the
              contact form on our website. We answer all messages within 24
              hours
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
