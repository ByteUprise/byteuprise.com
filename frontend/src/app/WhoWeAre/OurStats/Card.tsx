import React from "react";
import Image from "next/image";

export default function Card() {
  const cardData = [
    {
      image: "/images/s-1.png",
      count: "250+",
      title: "Project Deleivered",
    },

    {
      image: "/images/s-2.png",
      count: "50,000+",
      title: "Active Clients & Users",
    },

    {
      image: "/images/s-3.png",
      count: "5+ Years",
      title: "Industry Experience",
    },

    {
      image: "/images/s-4.png",
      count: "10+",
      title: "Countries Reached",
    },

    {
      image: "/images/s-5.png",
      count: "100+",
      title: "Corporate Partners",
    },

    {
      image: "/images/s-6.png",
      count: "4.8/5",
      title: "Customer Satisfaction",
    },
  ];

  const card2Data = [
    {
      Heading: "Growth Over Years",
      Image: "/images/s-7.png",
    },

    {
      Heading: "Global Presence",
      Image: "/images/s-8.png",
    },
  ];

  return (
    <div className="bg-black text-white lg:pl-16  lg:pr-16 pb-20 lg:pt-20 md:pt-20 sm:pt-20 pt-80">
      {/* CODE FOR 6 CARD */}

      <div className="flex flex-wrap justify-center gap-10 lg:pb-28">
        {cardData.map((item, idx) => (
          <div
            key={idx}
            className="h-[150px] w-[350px] bg-custom-gradient-2 hover:bg-custom-gradient rounded-[10px] border border-[white]"
          >
            <div className="mt-4 ml-4">
              <Image src={item.image} height={40} width={40} alt="image"/>
            </div>
            <h1 className="pl-4 pt-2 text-[32px] font-bold">{item.count}</h1>
            <p className="pl-4 ">{item.title}</p>
          </div>
        ))}
      </div>

      {/* CODE FOR 2 CARD */}

      <div className="flex flex-wrap  justify-center gap-8 pt-20  pl-[10px] pr-[10px] lg:p-0">
        {card2Data.map((item, idx) => (
          <div
            key={idx}
            className="h-[450px] w-[550px] bg-black rounded-[10px] border border-white mt-20 pl-[10px]"
          >
            <h1 className="font-bold lg:text-[50px] pl-8 pt-2 md:text-[40px] md:text-center text-[40px]">
              {item.Heading}
            </h1>
            <div className="h-[420px] w-[100%]  item-center ">
              <Image
                src={item.Image}
                height={300}
                width={300}
                className="w-[100%] pl-8 pr-8 lg:pt-4 pt-16"
                alt="image"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
