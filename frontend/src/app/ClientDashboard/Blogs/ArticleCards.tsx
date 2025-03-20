'use client'
import React, { useState, MouseEvent } from "react";
import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { FaArrowRight } from "react-icons/fa6";

export default function Trend() {
  const data = [
    {
      Image: "/images/b-13.png",
      Field: "web Development",
      Time: "5 min read",
      Title: "The Rise of Web Assembly",
      Description:
        "Exploring how WebAssembly is revolutionizing web performance and enabling new possibilities in browser-based applications",
      userImage: "/images/b-19.png",
      userName: "Sarah Johnson",
      postDate: "Posted on July 12, 2023",
    },
    {
      Image: "/images/b-14.png",
      Field: "Machine Learning",
      Time: "7 min read",
      Title: "The Future of Neural Network",
      Description:
        "Deep dive into how neural networks are evolving and their impact on artificial intelligence applications",
      userImage: "/images/b-20.png",
      userName: "Michael chen",
      postDate: "Posted on July 10, 2023",
    },
    {
      Image: "/images/b-15.png",
      Field: "CyberSecurity",
      Time: "6 min read",
      Title: "Zero Trust Security Model",
      Description:
        "Understanding the implementation and benefits of zero trust architecture in modern security frameworks",
      userImage: "/images/b-21.png",
      userName: "Emily Rodriguez",
      postDate: "Posted on July 8, 2023",
    },
    {
      Image: "/images/b-16.png",
      Field: "Digital Marketing",
      Time: "5 min read",
      Title: "Digital Marketing Trend 2024",
      Description:
        "New strategies and technologies reshaping the digital marketing landscape",
      userImage: "/images/b-22.png",
      userName: "Alex Turner",
      postDate: "Posted on July 7, 2023",
    },
    {
      Image: "/images/b-17.png",
      Field: "IoT",
      Time: "6 min read",
      Title: "IoT Revolution",
      Description:
        "How the Internet of Things is transforming industries and daily life",
      userImage: "/images/b-23.png",
      userName: "David Park",
      postDate: "Posted on July 5, 2023",
    },
    {
      Image: "/images/b-18.png",
      Field: "Cloud Computing",
      Time: "7 min read",
      Title: "Future of cloud computing",
      Description:
        "Latest developments in cloud technologies and their impact on business",
      userImage: "/images/b-24.png",
      userName: "Rachel Wong",
      postDate: "Posted on July 3, 2023",
    },
  ];

  const fieldColors = [
    "bg-red-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-orange-500",
    "bg-purple-500",
  ];

  const categories = [
    "All",
    "Career Advice",
    "Tech Updates",
    "Industry News",
    "Development Tips",
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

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
    <div className="bg-black text-white pb-20 lg:px-10 px-4">
      <section>
        <div className="bg-black p-4 w-full max-w-7xl flex flex-col gap-4">
          <div className="flex items-center gap-2 w-full bg-[#252628] text-white border border-gray-700 p-2 rounded-md">
            <CiSearch className="text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              className="bg-transparent text-white focus:ring-0 focus:border-0 w-full outline-none"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm rounded-md transition-all ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white"
                    : "bg-[#252628] text-gray-300 hover:bg-gray-700"
                }`}
              >
                {category}
              </Button>
            ))}
            <Button className="px-4 py-2 text-sm bg-[#252628] text-gray-300 hover:bg-gray-700 ml-auto md:ml-[450px]">
              Most Recent
            </Button>
          </div>
        </div>
      </section>

      {/* CARD PART */}
      <div className="pt-10 flex flex-wrap justify-center gap-5 pl-2 pr-2">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="h-auto w-full md:w-[45%] lg:w-[32%] bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 pb-5"
          >
            <div>
              <Image
                src={item.Image}
                alt={item.Title}
                height={200}
                width={360}
                className="w-full h-[200px] object-cover"
              />
            </div>
            <div className="flex gap-2 pt-2 items-center">
              <p
                className={`${
                  fieldColors[idx % fieldColors.length]
                } ml-4 pt-[2px] px-4 text-[10px] rounded-[5px] font-bold`}
              >
                {item.Field}
              </p>
              <p className="text-[12px] pt-1">{item.Time}</p>
            </div>
            <div>
              <p className="pl-4 pt-2">{item.Title}</p>
              <p className="pt-2 pl-4 text-[14px]">{item.Description}</p>
            </div>

            {/* User Profile & Button Container */}
            <div className="flex justify-between items-center mt-4 pl-4 pr-4">
              {/* User Info */}
              <div className="flex gap-2 items-center">
                <Image
                  src={item.userImage}
                  className="h-[30px] w-[30px] rounded-full"
                  height={30}
                  width={30}
                  alt="image"
                />
                <div>
                  <p className="text-[12px]">{item.userName}</p>
                  <p className="text-[11px]">{item.postDate}</p>
                </div>
              </div>

           
              <button
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
  className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
>
  <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
  Read More <FaArrowRight className="ml-2" />
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
