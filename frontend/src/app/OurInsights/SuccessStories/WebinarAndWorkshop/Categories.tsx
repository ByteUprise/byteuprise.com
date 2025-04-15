"use client";
import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import { MouseEvent } from "react";
import "../../../../components/Buttons/Button.css";
import Image from "next/image";
import Link from "next/link";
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
        "Learn how to create  web applications from the ground up. Explore cutting-edge frameworks, best coding practices, and insights from actual projects by attending our expert-led webinar.",
      speaker: "Michael Smith",
      date: "Mon 12 March",
      time: "01:00PM - 03:00PM",
      image: "/images/marketingImg.png",
    },

    {
      id: 2,
      title: "FullStack Development",
      description:
        "Learn how to build powerful web applications from the ground up. In this webinar, industry experts will guide you through modern frameworks, best coding practices.",
      speaker: "Michael Smith",
      date: "Mon 12 March ",
      time: "01:00PM - 03:00PM",
      image: "/images/marketingImg.png",
    },
  ];

  return (
<<<<<<< HEAD
    <div className="bg-black px-[10px] md:px-[105px]">
      <h1 className="text-center font-bold text-3xl pt-[25rem] sm:pt-5 text-white">
=======
    <div className="bg-black px-[20px] md:px-[105px]">
      <h1 className="text-center font-bold lg:text-[50px] md:text-[50px] text-[32px] pt-[25rem] sm:pt-5 text-white">
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
        Upcoming Webinars and Workshops
      </h1>

      <div className="flex sm:justify-end  sm:mt-10 sm:pb-10 justify-center mt-[3rem] ">
        <div className="bg-white h-[50px] w-[200px] ">
          <div className="flex justify-between pl-2 pr-2 items-center">
            <p className="pt-3 text-black text-2xl font-bold hover:cursor-pointer">
              Categories
            </p>
            <IoIosArrowDown className="block mt-4 text-2xl text-[#8C52FF]" />
          </div>
        </div>
      </div>

      {/* CARD PORTION
       */}

      <div className="relative flex flex-col lg:flex-row gap-[4rem] px-2 md:px-50 items-center justify-center mt-4 md:mt-0">
        {webinars.map((webinar) => (
          <div
            key={webinar.id}
            className=" h-auto w-full lg:w-[550px] border border-white rounded-[10px] "
          >
            <h1 className="pl-2 md:pl-8 text-[45px] font-bold text-[#8C52FF] pt-4">
              {webinar.title}
            </h1>
            <div className="flex mt-5">
              <div className="pl-2 md:pl-8">
                <p className="text-white  pt-8  md:text-xl ">
                  {webinar.description}
                </p>

                <h5 className="text-white  pt-8 ">Guest Speaker</h5>
                <p className="text-lg text-[#8C52FF] font-bold">
                  {webinar.speaker}
                </p>

                <p className="text-white sm:pt-5 pt-8 flex md:mt-10 gap-2 ">
                  <span className="pt-2">{webinar.date.split(" ")[0]}</span>
                  <span className="text-3xl text-white font-bold ">
                    {webinar.date.split(" ")[1]}
                  </span>
                  <span className="text-3xl text-white font-bold ">
                    {webinar.date.split(" ")[2]}
                  </span>
                </p>

                <div className="w-full  flex justify-start mb-10">
                  <div className="bg-[#8C52FF] px-1 text-center  mb-2 text-[16px] w-[auto] h-[20px]">
                    {webinar.time}
                  </div>
                </div>
              </div>
              <div className="px-4 md:px-8">
                <div className=" bg-[#8C52FF]  w-[115px] md:w-[245px] h-[145px] md:h-[305px]  relative  rounded-tl-[30px] rounded-br-[30px] md:rounded-tl-[40px] md:rounded-br-[35px]  ">
                  <Image
                    src={webinar.image}
                    alt={webinar.title}
                    className="md:w-[235px] md:h-[290px] rounded-tl-[30px] rounded-br-[30px]  animate-zoomInOut transition-all duration-1000"
                    height={145}
                    width={115}
                  />
                </div>
                <div className="main md:mt-10  md:px-6 sm:mt-14 mt-40 lg:mt-48 ">
                  <Link href='/OurInsights/SuccessStories/WebinarRegistration'>
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-5 sm:py-2  rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[14px] sm:text-[12px] "
                  >
                    <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2  " ></span>
                    Register now
                    <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                  </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
