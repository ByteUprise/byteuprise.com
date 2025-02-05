"use client";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

export default function Faqs() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null); // state with type annotation

  // Array of dropdown items with their details
  const dropdownItems = [
    {
      id: "dropdown1",
      question: "How do I register for a webinar or workshop?",
      answer:
        "You can register by visiting our official website , selecting the event you're interested in , filling out the registration form. You will receive a confirmation email with further details",
    },
    {
      id: "dropdown2",
      question: "will I receive a recording if I miss the live session?",
      answer:
        "Yes, most of our webinars and workshops are recorded. if you register, you will receive a link to the recording via email after the session",
    },
    {
      id: "dropdown3",
      question: "Do I need any special software to attend the webinar?",
      answer:
        "No, special software is required. You can join via web browser using the link provided in your confirmation email. However , we recommend using a stable internet connection for the best experience",
    },
    {
      id: "dropdown4",
      question: "Will I receive a certificate for attending the workshop?",
      answer:
        "Yes, participate who complete the workshop will receive a digital certificate of participation, which will be sent to their registered email.",
    },
  ];

  // Function to toggle specific dropdown
  const handleDropdownToggle = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id); // Toggle the dropdown
  };

  return (
    <div className="bg-black pb-20">
      <h2 className="text-center text-4xl pt-20 pb-4 text-white">
        Frequently Asked Question
      </h2>

      {/* Loop through dropdown items using map */}
      {dropdownItems.map((item) => (
        <div
          key={item.id}
          className="flex justify-center pl-[2rem] pr-[2rem] sm:pl-[5rem] sm:pr-[5rem] lg:pl-[5rem] lg:pr-[5rem] mt-[2rem]"
        >
          <div className="bg-white text-black w-full rounded-[15px]">
            <summary
              className="flex justify-between items-center pl-4 pr-4 cursor-pointer"
              onClick={() => handleDropdownToggle(item.id)}
            >
              <p className="sm:text-2xl md:text-2xl lg:text-2xl font-bold pt-5 pb-5">
                {item.question}
              </p>
              <span>
                <IoIosArrowDown
                  className={`text-[30px] text-[#8C52FF] transform ${
                    openDropdown === item.id ? "rotate-180" : ""
                  } transition-all`}
                />
              </span>
            </summary>

            {/* Dropdown content */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openDropdown === item.id
                  ? "h-[250px] sm:h-[140px] md:h-[140px] lg:h-[140px]"
                  : "h-0"
              }`}
              style={{
                padding: openDropdown === item.id ? "10px 15px" : "0px",
              }}
            >
              <hr className="border border-black" />
              <p className="text-lg text-gray-600">{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
