"use client";
import React from "react";
import { useRef } from "react";
import Image from "next/image";

const news = [
  {
    image: "/images/news.png",
    date: "26th December, 2024",
    description:
      "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
  },
  {
    image: "/images/news.png",
    date: "26th December, 2024",
    description:
      "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
  },
  {
    image: "/images/news.png",
    date: "26th December, 2024",
    description:
      "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
  },
];

const ByteupriseNews = () => {
  const scrollContainerRef = useRef(null);
  
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  return (
    <section className="px-16 py-20">
      <h1 className="text-white text-center text-5xl  font-bold mb-16">
        ByteUprise news
      </h1>
      <div className="relative">
        <div
          className="flex gap-6 overflow-x-auto scrollbar-hide"
          ref={scrollContainerRef}
        >
          {news.map((item, index) => (
            <div
              key={index}
              className="flex flex-shrink-0 w-[1350px] h-[300px] gap-6 border-2 border-[#8C52FF] p-8 rounded-xl  mb-4"
            >
              <Image
                src={item.image}
                alt="news"
                width={425}
                height={178}
              ></Image>
              <div>
                <p className="text-white text-right text-[20px] font-boldt mb-4">
                  {item.date}
                </p>
                <p className="text-white text-[30px] font-boldt">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex">
          <div className="ml-auto flex gap-6">
            <button
              className="bg-gray-700 p-4 text-xl text-white"
              onClick={scrollLeft}
            >
              &lt;
            </button>
            <button
              className="bg-gray-700 p-4 text-xl text-white"
              onClick={scrollRight}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ByteupriseNews;
