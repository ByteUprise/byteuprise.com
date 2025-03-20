"use client";
import React from "react";
import { MouseEvent } from "react";

export default function Subscription() {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "10%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  const Data = [
    {
      plan: "Business Web Package",
      amt: "$899.00/month", // Full amount including the 'month' text
      renewal: "Next Renewal on March 28, 2024",
    },

    {
      plan: "Enterprise Web Package",
      amt: "$299.00/month",
      renewal: "Next Renewal on March 15, 2024",
    },
  ];

  return (
    <div className="lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 pt-10 pb-20 bg-black text-white sm:pl-16 sm:pr-16 pl-4 pr-4">
      {Data.map((item, index) => (
        <div
          key={index}
          className="h-[250px] w-full border border-white rounded-[20px] bg-custom-gradient-2 hover:bg-custom-gradient mt-5 "
        >
          <div className="flex justify-between p-10">
            <div>
              <p className="lg:text-[32px] font-bold">{item.plan}</p>
              <p className="lg:text-[40px] font-bold">
                {/* Split amount and apply different styles while keeping the slash */}
                <span className="lg:text-[40px]">{item.amt.split("/")[0]}</span>
                <span className="lg:text-[20px]">
                  /{item.amt.split("/")[1]}
                </span>
              </p>
              <p className="lg:text-[20px] text-[#8C52FF] mt-4">
                {item.renewal}
              </p>
            </div>
            <div>
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-block border-[1px] border-[white] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden  hover:text-white bg-[#FF0000] text-white"
              >
                <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] opacity-0 transition-all duration-300"></span>
                Cancel
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
