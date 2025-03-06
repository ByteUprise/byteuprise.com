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
    <div className="bg-black text-white pb-20 pl-2 pr-2 lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 sm:pl-16 sm:pr-16">
      <div>
        <h1 className="text-center font-bold text-xl">
          Industry Insights Dashboard
        </h1>
        <p className="text-center pt-4 pb-4">
          Track Key metrics and industry growth indicators
        </p>
      </div>

      {/* Flex container for two divs */}
      <div className="flex flex-wrap justify-center  gap-8 ">
        {data.map((item, idx) => (
          <div key={idx} className=" h-[350px] md:w-[100%] lg:w-[550px] mt-14 ">
            <p className="text-center sm:text-start">{item.Title}</p>
            <div className="">
              <Image src={item.image} alt="Industry" className="w-[100%] h-[400px] pt-8 lg:h-[350px] " height={350} width={550} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
