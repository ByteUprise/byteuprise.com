"use client";
import React, { useRef, useState, useEffect, MouseEvent } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import Image from "next/image";

const Featured = () => {
  const webinars = [
    {
      id: 1,
      description:
        "Discover the latest digital marketing trends and strategies in our featured past webinar. Click on the 'Watch Replay' button to watch the webinar.",
      speaker: "Michael Smith",
      date: "Mon 12 March",
      time: "01:00 PM - 03:00 PM",
      imageUrl: "/images/marketing.png",
      buttonText: "Watch Replay",
    },
    {
      id: 2,
      description:
        "Discover the latest digital marketing trends and strategies in our featured past webinar. Click on the 'Watch Replay' button to watch the webinar.",
      speaker: "Michael Smith",
      date: "Mon 12 March",
      time: "01:00 PM - 03:00 PM",
      imageUrl: "/images/marketing.png",
      buttonText: "Watch Replay ",
    },

    {
      id: 3,
      description:
        "Discover the latest digital marketing trends and strategies in our featured past webinar. Click on the 'Watch Replay' button to watch the webinar.",
      speaker: "Michael Smith",
      date: "mon 12 March",
      time: "01:00 PM - 03:00 PM",
      imageUrl: "/images/marketing.png",
      buttonText: "Watch Replay ",
    },

    {
      id: 4,
      description:
        "Discover the latest digital marketing trends and strategies in our featured past webinar. Click on the 'Watch Replay' button to watch the webinar.",
      speaker: "Michael Smith",
      date: "mon 12 March",
      time: "01:00 PM - 03:00 PM",
      imageUrl: "/images/marketing.png",
      buttonText: "Watch Replay ",
    },

    {
      id: 5,
      description:
        "Discover the latest digital marketing trends and strategies in our featured past webinar. Click on the 'Watch Replay' button to watch the webinar.",
      speaker: "Michael Smith",
      date: "mon 12 March",
      time: "01:00 PM - 03:00 PM",
      imageUrl: "/images/marketing.png",
      buttonText: "Watch Replay ",
    },
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "50%";
    ripple.style.top = "50%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [isEnd, setIsEnd] = useState(false);
  const itemWidth = 900;
  const gap = 16;
  const scrollAmount = itemWidth + gap;

  const checkScrollPosition = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftButton(scrollLeft > 0);
    setIsEnd(scrollLeft + clientWidth >= scrollWidth);
  };

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = scrollRef.current;
    container?.addEventListener("scroll", checkScrollPosition);
    return () => container?.removeEventListener("scroll", checkScrollPosition);
  }, []);

  return (
    <div className="flex flex-col gap-4 p-5 bg-black">
      <h1 className="text-center pt-10 lg:text-[50px] md:text-[50px] text-[32px] font-bold text-white pb-20">
        Featured Past Webinar
      </h1>
      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-4 scrollbar-hide scroll-smooth flex-nowrap snap-x w-full h-[auto] sm:pl-16 "
      >
        {webinars.map((webinar) => (
          <div key={webinar.id} className="flex  p-2 md:m-8  ">
            <div
              className="  h-auto w-full  flex-shrink-0  md:w-[750px] lg:w-[900px]
            rounded-lg flex md:flex-row flex-col-reverse items-center justify-center snap-center shadow-md
            hover:shadow-lg transition-shadow bg-black text-white border border-white pb-5"
            >
              <div className=" md:w-[50%] py-2 px-16 md:px-2">
                <p className=" md:pl-8 pt-2 md:pt-5 text-sm sm:text-base md:text-xl">
                  {webinar.description}
                </p>
                <p className="md:pl-8 pt-2 md:pt-5">Guest speaker</p>
                <p className="md:pl-8 text-[#8C52FF] text-xl font-bold">
                  {webinar.speaker}
                </p>

                <div className="flex md:flex-row flex-col item-center mt-2 md:mt-7 gap-5  ">
                  <div className="">
                    <p className="md:pl-8 flex items-center gap-2">
                      {webinar.date.split(" ")[0]} {/* "Mon" */}
                      <span className="text-3xl text-white font-bold">
                        {webinar.date.split(" ")[1]} {/* "12" */}
                      </span>
                      <span className="text-3xl text-white font-bold">
                        {webinar.date.split(" ")[2]} {/* "March" */}
                      </span>
                    </p>

                    <p className="md:ml-8 bg-[#8C52FF] px-4 py-1 text-white rounded-md">
                      {webinar.time}
                    </p>
                  </div>

                  <div className="mt-2">
                    <button
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] 
                        px-5 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden 
                        text-[#8C52FF] hover:text-white sm:px-3  sm:text-sm text-[10px]"
                    >
                      <span className="ripple absolute w-3 h-3 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
                      {webinar.buttonText}
                      <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200 sm:text-xs sm:pl-0.5 " />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex  justify-center sm:justify-start p-2 sm:p-2 h-100 w-100 ">
                <Image
                  src={webinar.imageUrl}
                  alt="marketingImg"
                  height={300}
                  width={420}
                  className="md:pl-10 pt-1  "
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Buttons Container
       */}
      <div className="w-full flex justify-end gap-4">
        {showLeftButton && (
          <button
            onClick={scrollLeft}
            className="px-4 py-2 text-white bg-gray-600 rounded-md  transition-colors shadow-md"
          >
            <MdOutlineKeyboardArrowLeft className="text-4xl" />
          </button>
        )}
        {!isEnd && (
          <button
            onClick={scrollRight}
            className="px-4 py-2 text-white bg-gray-600 rounded-md  transition-colors shadow-md"
          >
            <MdOutlineKeyboardArrowRight className="text-4xl" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Featured;