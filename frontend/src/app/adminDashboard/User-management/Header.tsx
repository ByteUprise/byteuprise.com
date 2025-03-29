'use client';
import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
import { IoSettingsSharp, IoSearch } from "react-icons/io5";
import Image from "next/image";
import Navigation from '../admin_payment/navigation';  // Import the Navbar component

const Header: React.FC = () => {
  // State to keep track of which button is clicked
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  // Function to handle button clicks
  const handleButtonClick = (buttonName: string) => {
    setClickedButton(buttonName === clickedButton ? null : buttonName);
  };

  return (
    <div>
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

      {/* Use the pre-made Navbar component */}
      <Navigation />
    </div>
  );
};

export default Header;