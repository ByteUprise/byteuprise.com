"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const Transcript = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 pt-24">
      {/* Heading */}
      <h2 
        className="text-xl font-bold text-white mb-4 flex items-center justify-start"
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
        className="w-full border p-6 rounded-lg relative"
        style={{
          borderColor: "#FFFFFF",
          background: "linear-gradient(to right, #8C52FF, #000000)"
        }}
      >
        {/* Expandable Text */}
        <div className={`overflow-hidden transition-all ${expanded ? "max-h-full" : "max-h-24"}`}>
          <p 
            className="bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.
          </p>
          <p 
            className="mt-2 bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent"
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










