import React from "react";
import Image from "next/image";
export default function Dashboard() {
  const data = [
    {
      Title: "Technology Adoption Trends",
      image: "/images/b-25.png",
    },
    {
      Title: "Market Growth Forecast",
      image: "/images/b-26.png",
    },

    {
      Title: "Investment Distribution",
      image: "/images/b-27.png",
    },

    {
      Title: "Regional Innovation index",
      image: "/images/b-28.png",
    },
  ];

  return (
    <div className="bg-black text-white sm:pl-20 sm:pr-20 pb-20">
      <div>
        <h1 className="text-center font-bold text-xl">
          Industry Insights Dashboard
        </h1>
        <p className="text-center pt-4 pb-4">
          Track Key metrics and industry growth indicators
        </p>
      </div>

      {/* Flex container for two divs */}
      <div className="flex gap-10 mt-10 flex-wrap">
        {data.map((item, idx) => (
          <div
            key={idx}
            className=" sm:h-[350px] sm:w-[520px] h-[300px] w-[90%] ml-5 sm:ml-0 "
          >
            <p className="text-center sm:text-start">{item.Title}</p>
            <div className="">
              <Image
                src={item.image}
                alt="Industry"
                className="w-[100%] h-[90%] pt-8"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
