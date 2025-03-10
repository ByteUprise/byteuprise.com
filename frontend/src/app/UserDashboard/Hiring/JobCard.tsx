"use client";
import React from "react";
import { MouseEvent } from "react";
import { IoLocation } from "react-icons/io5";
import "../../../components/Buttons/Button.css";
import Image from "next/image";

export default function JobCard() {
  const data = [
    {
      image: "/images/D17.png",
      Position: "Product Design Intern",
      company: "FinTech Innovation",
      location: "New York, NY",
      skills: ["Figma", "UI/UX", "Student"], // Array of skills
    },
    {
      image: "/images/D18.png",
      Position: "Senior Frontend Developer",
      company: "TechCorp Solution",
      location: "San Francisco , CA(Remote)",
      skills: ["React", "TypeScript", "5+ Years"],
    },
    {
      image: "/images/D19.png",
      Position: "ML Engineer",
      company: "AI Innovation Ltd",
      location: "London, UK (Hybrid)",
      skills: ["Python", "TensorFlow", "3+ years"],
    },
    {
      image: "/images/D20.png",
      Position: "Backend Developer",
      company: "CloudTech System",
      location: "Austin, TX (Remote)",
      skills: ["Node.js", "AWS", "4+ years"],
    },
    {
      image: "/images/D21.png",
      Position: "Mobile App Developer",
      company: "AppWorks Mobile",
      location: "Berlin Germany",
      skills: ["Flutter", "IOS", "3+ years"],
    },
    {
      image: "/images/D22.png",
      Position: "Data Engineer",
      company: "DataFlow Analytics",
      location: "Toronto, Canada(Hybrid)",
      skills: ["Spark", "SQL", "2+ Years"],
    },
  ];

  // Color array for different job positions or skills
  const colors = [
    ["#AC1BF5", "#FF0F53", "#48944C"],
    ["#F22525", "#1FD450", "#F78930"],
    ["#E1C820EB", "#EF1F1F", "#2AD24C"],
    ["#EF1E1E", "#2AD24C", "#FF7614"],
    ["#22C525", "#FB0D0D", "#E39C0E"],
    ["#FF8C00", "#FF0000", "#23AE25"],
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "30%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white lg:px-12 pb-5 md:px-16 sm:px-16 px-[20px]">
      <div className="flex justify-center flex-wrap items-center gap-4">
        {data.map((item, jobIndex) => (
          <div
            key={jobIndex}
            className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 lg:w-[370px] flex flex-col items-center p-4 py-8 rounded-[10px]"
          >
            <div className="mb-4">
              <Image
                src={item.image}
                alt="job-image"
                className="h-[80px] w-[80px]"
                height={80}
                width={80}
              />
            </div>

            <div className="text-center mb-2">
              <p className="font-bold text-[20px] pt-2">{item.Position}</p>
              <p className="pt-2">{item.company}</p>
              <div className="flex justify-center mt-2">
                <div className="flex items-center">
                  <IoLocation className="text-[#8C52FF] text-[20px]" />
                  <p className="pt-1 pl-2 text-[16px]">{item.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              {item.skills.map((skill, skillIndex) => (
                <p
                  key={skillIndex}
                  className="text-center font-medium text-[12px]"
                  style={{
                    backgroundColor:
                      colors[jobIndex % colors.length][
                        skillIndex % colors[jobIndex].length
                      ], // Dynamically assign a color based on jobIndex for each skill
                    padding: "2px 8px",
                    borderRadius: "25px",
                  }}
                >
                  {skill}
                </p>
              ))}
            </div>

            <div className="flex justify-center mt-4">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-28 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
              >
                <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
