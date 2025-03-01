"use client";
import React from "react";
import { MouseEvent } from "react";
import "../../../components/Buttons/Button.css";
import Image from "next/image";
export default function Card() {
  const data = [
    {
      title: "Enrolled Internships",
      count: "3",
      image: "/images/D1.png",
    },

    {
      title: "Training Programs",
      count: "2",
      image: "/images/cap.png",
    },

    {
      title: "Pending Applications",
      count: "1",
      image: "/images/D3.png",
    },
  ];

  const ActiveProgram = [
    {
      title: "Web Development Internship",
      bookmarkImg: "/images/D4.png",
      companyName: "TechCorp Solutions",
      status: "Active",
      calenderImg: "/images/D5.png",
      time: " 3 months remaining ",
      Progress: "Progress",
      count: "65%", // Percentage value
    },

    {
      title: "UI/UX Design Training",
      bookmarkImg: "/images/D6.png",
      companyName: "Design Academy",
      status: "Active",
      calenderImg: "/images/D5.png",
      time: " 2 months remaining ",
      Progress: "Progress",
      count: "40%", // Percentage value
    },
  ];

  const RecentActivity = [
    {
      image: "/images/D7.png",
      title: "Submitted weekly report for Web Development Internship",
      time: "2 hours ago",
    },

    {
      image: "/images/D8.png",
      title: "Applied for Data Science Internship at DataTech Inc.",
      time: "Yesterday",
    },

    {
      image: "/images/D9.png",
      title: "Complete module 3 in UI/UX Training",
      time: "2 days ago",
    },
  ];

  const Deadline = [
    {
      title: "Project Presentation",
      field: "Web Development Internship",
      days: "2 days left",
      date: "Dec 15, 2023",
    },

    {
      title: "Project Presentation",
      field: "Web Development Internship",
      days: "5 days left",
      date: "Dec 15, 2023",
    },
  ];

  const buttonContent = [
    {
      text: "Submit Report",
      image: "/images/D10.png",
    },

    {
      text: "Schedule Meeting",
      image: "/images/D11.png",
    },

    {
      text: "Contact Mentor",
      image: "/images/D12.png",
    },
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "30%";
    ripple.style.top = "1%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white pb-20 lg:px-16 md:px-16 sm:px-16 px-[16px]">
      <section>
        <div className=" flex flex-wrap justify-center gap-4 items-center ">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 h-auto w-full lg:w-[360px]  rounded-[10px]"
            >
              <div className="flex justify-between item-center   px-4 py-4">
                <div>
                  <p>{item.title}</p>
                  <p className="text-[40px] font-bold">{item.count}</p>
                </div>
                <div className="bg-[#8C52FF] h-[80px] w-[80px] rounded-full flex justify-center items-center">
                  <Image
                  alt='image'
                    src={item.image}
                    height={30}
                    width={30}
                    className="h-[30px] w-[30px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVE PROGRAM SECTION */}

      <section>
        <div className="flex flex-wrap justify-center item-center h-auto w-full pt-5 gap-3 ">
          <div className="w-full lg:w-[750px] h-auto">
            <div className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 lg:w-[740px] rounded-[15px] px-4 lg:h-[400px]">
              <h1 className="px-8 py-5 font-bold text-[20px]">
                Active programs
              </h1>
              <div>
                {ActiveProgram.map((item, index) => (
                  <div
                    key={index}
                    className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient  my-4 mt-4 border border-gray-400 rounded-[15px] px-5 "
                  >
                    <div className="flex justify-between flex-nowrap my-2">
                      <div>
                        <p className="text-[14px] font-semibold">
                          {item.title}
                        </p>

                        <div className="flex flex-nowrap gap-2 justify-center items-center">
                          <div className="flex flex-nowrap gap-2 justify-center items-center pt-3">
                            <div>
                              <Image
                              alt="image"
                                src={item.bookmarkImg}
                                height={15}
                                width={15}
                                className="h-[15px] w-[15px]"
                              />
                            </div>
                            <p className="text-[12px]">{item.companyName}</p>
                          </div>

                          <div className="flex flex-nowrap gap-2 justify-center items-center pt-3">
                            <div>
                              <Image
                              alt="image"
                                src={item.calenderImg}
                                height={15}
                                width={15}
                                className="h-[15px] w-[15px]"
                              />
                            </div>
                            <p className="text-[12px]">{item.time}</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#11BB3F] h-[20px] w-[50px] flex justify-center item-center rounded-[5px]">
                        <p className="text-[10px] pt-[2px]">{item.status}</p>
                      </div>
                    </div>

                    <div className="flex justify-between flex-nowrap pt-4 ">
                      <p className="text-[12px]">{item.Progress}</p>
                      <p className="text-[12px]">{item.count}</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-[#374151] rounded-full h-2 my-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: item.count }} // Dynamic width based on count
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* RECENT ACTIVITY */}
            </div>
            <div className="bg-custom-gradient-2 hover:bg-custom-gradient h-auto w-full border border-gray-400 mt-5 rounded-[15px] px-5 py-5 lg:w-[740px]">
              <h2 className="text-[16px] font-bold">Recent Activity</h2>

              <div>
                {RecentActivity.map((item, index) => (
                  <div key={index}>
                    <div className="flex mt-2 gap-3 item-center ">
                      <div className="mt-1">
                        <Image
                        alt='image'
                          src={item.image}
                          height={20}
                          width={20}
                          className="h-[20px] w-[20px]"
                        />
                      </div>
                      <div>
                        <p className="text-[14px] font-semi-bold">
                          {item.title}
                        </p>
                        <p className="text-[12px]">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DEADLINE PART CONTAINER */}

          <div className="h-auto w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 lg:w-[360px] lg:h-[620px] rounded-[15px]">
            <h1 className="px-5  py-5 font-semibold">Upcoming Deadlines</h1>

            {Deadline.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center px-5 py-5">
                  <div>
                    <p className="text-[14px]">{item.title}</p>
                    <p className="text-[11px]">{item.field}</p>
                  </div>

                  <div>
                    <p className="text-[11px]"
                    style={{
                      color : item.days === "2 days left" ? "#FF0000" :"#FACC15"
                    }}
                    >{item.days}</p>
                    <p className="text-[11px]">{item.date}</p>
                  </div>
                </div>
              </div>
            ))}

            <h3 className="px-5 pt-10 font-semibold">Quick Actions</h3>

            <div className="px-5 py-5">
              {buttonContent.map((item, index) => (
                <div key={index} className="flex justify-center mt-4">
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative  border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[14px] flex items-center gap-2" // Added `flex` and `items-center` for alignment
                    style={{
                      paddingLeft:
                        item.text === "Submit Report"
                          ? "94px"
                          : item.text === "Contact Mentor"
                          ? "90px"
                          : "80px",
                      paddingRight:
                        item.text === "Submit Report"
                          ? "94px"
                          : item.text === "Contact Mentor"
                          ? "90px"
                          : "80px",
                    }}
                  >
                    <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[0%] hover:opacity-0 transition-all duration-300"></span>
                    {/* Image and Text aligned horizontally */}
                    <Image
                      src={item.image}
                      className="h-5 w-5"
                      alt="button icon"
                      height={20}
                      width={20}
                    />
                    {/* Image */}
                    <span>{item.text}</span> {/* Text */}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
