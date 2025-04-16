import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import Image from "next/image";

export default function Featured() {
  const featuredData = [
    {
      img: "/images/b-1.png",
      date: "June 21, 2025",
      title: "ByteUprise Corporation Blog",
      description:
        "ByteUprise and OpenAI evolve partnership to drive the next phase of AI.",
    },
    {
      img: "/images/b-2.png",
      date: "June 21, 2025",
      title: "Innovation Blog",
      description:
        "ByteUprise unveils groundbreaking AI research center in Silicon Valley.",
    },
  ];

  const newsData = [
    {
      img: "/images/b-3.png",
      date: "Jan 13, 2025",
      title: "ByteUprise Corporate Blogs",
      description: "Introducing CoreAI - Platform and Tools",
    },
    {
      img: "/images/b-4.png",
      date: "Nov 12, 2024",
      title: "Chief Marketing Office Blog",
      description:
        "IDC's 2024 AI opportunity study : Top five AI trends to watch",
    },
  ];

  const xData = [
    {
      date: "Oct 13, 2024",
      title: "ByteUprise Corporate Blog",
      description:
        "ByteUprise names Jay Parikh as a member of the senior leadership team.",
    },
    {
      date: "Oct 15, 2024",
      title: "ByteUprise Corporate Blog",
      description:
        "ByteUprise announces new AI-powered features for ByteUprise 365",
    },
    {
      date: "Oct 1, 2024",
      title: "Developer Blog",
      description: "Introducing new developer tools for AI Integration",
    },
    {
      date: "Dec 15, 2024",
      title: "ByteUprise Corporate Blog",
      description:
        "ByteUprise Announces breakthrough in qunatum computing research ",
    },
  ];

  return (
    <div className="bg-black text-white overflow-x-hidden pb-10 lg:pt-20 md:pt-20 sm:pt-40 ">
      {/* FEATURED DATA */}

      <div className="flex  flex-wrap   gap-5 lg:pl-16 lg:pr-16 justify-center pt-10 ">
        <div>
          <h1 className="text-[32px] md:text-[60px] font-bold text-center  sm-pt-0 pt-5 md:text-center sm:text-center">
            Featured
          </h1>
          {featuredData.map((item, idx) => (
            <div
              key={idx}
              className="  mt-3 rounded-[10px] bg-custom-gradient-2 hover:bg-custom-gradient md:h-[550px] md:w-[750px] lg:w-[700px] "
            >
              <div>
                <Image
                  src={item.img}
                  className="md:h-[480px] md:w-[750px] p-2 rounded-[20px]"
                  alt="image"
                  height={480}
                  width={750}
                />
              </div>
              <div className="flex gap-4 pl-4 pt-4">
                <p className="text-[16px]">{item.date}</p>
                <p className="text-[18px] text-[#8C52FF]">{item.title}</p>  
              </div>
              <p className="pl-4 pt-1 pb-3 text-[16px] font-bold ">
                {item.description}
                <span>
                  <FaArrowRight className="inline ml-2" />
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* NEWS DIV */}

        <div className="">
          <h1 className="text-[32px] md:text-[60px] font-bold text-center sm:text-start sm:mt-5">
            More News
          </h1>

          {newsData.map((item, idx) => (
            <div
              key={idx}
              className="md:h-[250px] w-[375px]  bg-custom-gradient-2 hover:bg-custom-gradient  mt-[13px] ml-5 sm:ml-0  md:w-[500px] md:h-[250px] lg:w-[400px] "
            >
              <div className="">
                <Image
                  src={item.img}
                  className="h-[170px] w-[100%]"
                  alt="image"
                  height={170}
                  width={375}
                />
              </div>
              <div className="flex gap-4">
                <p className="text-[10px] pt-2 pl-2">{item.date}</p>
                <p className="text-[18px] text-[#8C52FF] pt-2 pl-1">
                  {item.title}
                </p>
              </div>
              <p className="pt-3 pl-2 text-[16px] font-bold">
                {item.description}
                <span>
                  <FaArrowRight className="inline ml-2" />
                </span>
              </p>
            </div>
          ))}

          {/* X datda */}
          {xData.map((item, idx) => (
            <div
              key={idx}
              className="h-[90px] w-[375px]  bg-custom-gradient-2 hover:bg-custom-gradient mt-8 rounded-[10px] ml-5 sm:ml-0 md:w-[500px] lg:w-[400px]"
            >
              <div className="flex">
                <p className="text-[10px] pt-2 pl-2">{item.date}</p>
                <p className="text-[10px] text-[#8C52FF]  pt-2 pl-1">
                  {item.title}
                </p>
              </div>
              <p className="text-sm font-bold pt-3 pl-2">
                {item.description}
                <span>
                  <FaArrowRight className="inline ml-2" />
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
