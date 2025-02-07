"use client";
import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import { MouseEvent } from "react";
import "../../components/Buttons/Button.css";

export default function Categories() {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "-5%";
    ripple.style.top = "50%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  // Array of webinar objects
  const webinars = [
    {
      id: 1,
      title: "Digital Marketing",
      description:
        "Discover the latest digital marketing trends and strategies in our upcoming webinar. Register now to learn from expert speakers on social media marketing.",
      speaker: "Michael Smith",
      date: "Mon 12March",
      time: "01:00PM - 03:00PM",
      image: "/images/marketingImg.png",
    },

    {
      id: 2,
      title: "Digital Marketing",
      description:
        "Discover the latest digital marketing trends and strategies in our upcoming webinar. Register now to learn from expert speakers on social media marketing.",
      speaker: "Michael Smith",
      date: "Mon 12March",
      time: "01:00PM - 03:00PM",
      image: "/images/marketingImg.png",
    },
  ];

  return (
    <div className="bg-black">
      <h1 className="text-center font-bold text-3xl pt-8 text-white">
        Upcoming Webinars and Workshops
      </h1>

      <div className="flex sm:justify-end sm:pr-[5rem] sm:mt-10 sm:pb-10 justify-center mt-[3rem] ">
        <div className="bg-white h-[50px] w-[200px] ">
          <div className="flex justify-between pl-2 pr-2 items-center">
            <p className="pt-3 text-2xl font-bold text-black hover:cursor-pointer">
              Categories
            </p>
            <IoIosArrowDown className="block mt-4 text-2xl text-[#8C52FF]" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-[1rem] sm:pl-16 sm:pr-16 sm:pb-4 pl-[16px] pb-5 mt-5 ">
        {webinars.map((webinar) => (
          <div
            key={webinar.id}
            className="sm:h-[600px] sm:w-[510px] border border-white rounded-[10px] h-[600px] w-[400px] sm:ml-8"
          >
            <h1 className="pl-8 text-[45px] font-bold text-[#8C52FF] pt-4">
              {webinar.title}
            </h1>
            <div className="flex mt-5">
              <div>
                <p className="text-white pl-8 pt-8 sm:text-lg text-[14px] w-[150px] sm:w-[90%]">
                  {webinar.description}
                </p>

                <h5 className="text-white pl-8 pt-8 text-lg">Guest Speaker</h5>
                <p className="pl-8 text-2xl text-[#8C52FF] font-bold">
                  {webinar.speaker}
                </p>

                <p className="text-white pl-8 sm:pt-11 pt-8">
                  {webinar.date.split(" ")[0]}{" "}
                  <span className="text-3xl text-white font-bold">
                    {webinar.date.split(" ")[1]}
                  </span>
                  <span className="text-3xl text-white font-bold">
                    {webinar.date.split(" ")[2]}
                  </span>
                </p>
                <div className="h-15 w-40  ml-8 text-white p-1 mt-1">
                  <p className="bg-[#8C52FF]">{webinar.time}</p>
                </div>
              </div>
              <div>
                <div className="mt-4 ml-6 sm:h-[150px] sm:w-[220px] relative rounded-tl-[30px] rounded-br-[30px] pr-10 animate-zoomInOut transition-all duration-1000">
                  <img src={webinar.image} alt={webinar.title} />
                </div>

                <div className="main  sm:mt-[14rem] mt-[12rem]">
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-5 sm:py-2 py-3 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[14px] sm:text-[12px] "
                  >
                    <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2  "></span>
                    Register now
                    <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
