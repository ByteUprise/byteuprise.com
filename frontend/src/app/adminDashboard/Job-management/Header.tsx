'use client';
import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp, IoSearch } from "react-icons/io5";
import Image from "next/image";

const Header: React.FC = () => {
  // State to keep track of which button is clicked
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  // Function to handle button clicks
  const handleButtonClick = (buttonName: string) => {
    setClickedButton(buttonName === clickedButton ? null : buttonName);
  };

  // Array of button names
  const buttons: string[] = [
    "DASHBOARD",
    "USER MANAGEMENT",
    "INTERNSHIP & JOB",
    "SERVICES",
    "TRAINING & SKILLS",
    "RESOURCES",
    "PAYMENTS",
    "ANALYTICS",
    "SUPPORT",
    "SETTINGS",
  ];

  // Define the button text style
  const buttonTextStyle = {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: 700,
    fontSize: "18px", // Adjusted font size
    lineHeight: "162%",
    letterSpacing: "0%",
    textAlign: "center" as const,
    textTransform: "uppercase" as const,
  } as const;

  return (
    <div className="bg-black text-white">
      {/* Header Section */}
      <div className="flex flex-wrap justify-between items-center h-auto w-full lg:px-10">
        {/* Logo */}
        <div className="flex justify-center md:justify-start w-full md:w-auto">
          <Image
            src="/images/i-1.png"
            height={90}
            width={100}
            className="h-[90px] w-[100px]"
            alt="image"
            priority
          />
        </div>

        {/* Search Bar and Icons */}
        <div className="flex flex-wrap gap-4 justify-center items-center w-full md:w-auto px-6">
          <div className="relative">
            <input
              placeholder="Search anything...."
              className="py-3 rounded-full lg:w-[500px] md:w-[400px] w-[300px] text-[12px] text-black text-start focus:border-none focus:outline-none pl-4"
            />
            {/* Positioned the icon inside the input box */}
            <div className="h-[30px] w-[30px] rounded-[10px] border border-[#8C52FF] absolute right-2 top-1 flex justify-center items-center">
              <IoSearch className="text-[#8C52FF]" />
            </div>
          </div>

          {/* Icons (Bell and Settings) */}
          <div className="flex gap-8 mt-1">
            <FaBell className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
            <IoSettingsSharp className="text-[#8C52FF] text-[30px] hover:cursor-pointer mt-2" />
          </div>

          {/* Profile Image */}
          <div className="mt-3 md:mb-4 sm:mb-4 mb-4">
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

      {/* Button Section */}
      <section className="pt-10 lg:px-8">
        <div
          style={{
            backgroundColor: "rgba(56, 57, 58, 1)",
            padding: "10px 20px",
            width: "95%",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
          className="text-white lg:px-16"
        >
          {/* Responsive grid layout for buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1">
            {buttons.map((buttonName) => (
              <div key={buttonName} className="flex justify-center">
                <button
                  style={{
                    ...buttonTextStyle,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "50px",
                    borderRadius: "5px",
                    width: "100%",
                    padding: "0 15px", // Default padding (used for smaller screens)
                  }}
                  className={`${
                    buttonName === clickedButton
                      ? "bg-[#8C52FF]" // Active button color changed to #8C52FF
                      : buttonName === "INTERNSHIP & JOB" &&
                        clickedButton === null
                      ? "bg-[#8C52FF]" // Specific color for USER MANAGEMENT when no button is clicked
                      : "bg-transparent" // Default color for other buttons
                  } text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl lg:px-10 md:px-12 xl:px-15`}
                  onClick={() => handleButtonClick(buttonName)}
                >
                  {buttonName}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;
