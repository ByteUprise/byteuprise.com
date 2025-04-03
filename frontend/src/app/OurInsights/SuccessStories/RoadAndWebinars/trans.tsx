"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const Transcript = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="px-[20px] md:px-[105px] pt-24">
      {/* Heading */}
      <h2 
        className="text-[32px] md:text-5xl font-bold text-white mb-4 flex items-center justify-start"
        style={{
          width: "253px",
          height: "61px",
          backgroundColor: "#000000",
          borderRadius: "8px",
          paddingLeft: "12px",
          display: "flex",
          alignItems: "center"
        }}
      >
        Transcript
      </h2>

      {/* Transcript Box */}
      <div 
        className="w-full border border-[#FFFFFF] border-b-4 border-r-4 py-8 px-4 md:px-12  relative bg-custom-gradient-2"
      >
        {/* Expandable Text */}
        <div className={`overflow-hidden transition-all ${expanded ? "max-h-full" : "max-h-40"}`}>
          <p 
            className="text-[20px] md:text-2xl"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.
          </p>
          <p 
            className="mt-2 text-[20px] md:text-2xl"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Expand/Collapse Button */}
        <button
          className="absolute bottom-2 right-2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-80 transition"
          onClick={() => setExpanded(!expanded)}
        >
          <FaChevronDown className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  );
};

export default Transcript;










