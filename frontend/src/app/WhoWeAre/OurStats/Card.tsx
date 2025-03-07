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
    <div className="bg-black text-white lg:pl-16 lg:pr-16 pb-20 pt-20 sm:pt-20 md:pt-20 lg:pt-20">
      {/* Grid for 6 Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 justify-center px-2 sm:px-4 lg:px-6 mb-10">
  {cardData.map((item, idx) => (
    <div
      key={idx}
      className="w-full sm:w-[400px] lg:w-[450px] xl:w-[500px] h-[220px] bg-custom-gradient-2 hover:bg-custom-gradient rounded-lg border border-white p-6 flex flex-col items-start text-left justify-between"
    >
      <Image src={item.image} height={60} width={60} alt="icon" />
      <h1 className="text-4xl font-bold">{item.count}</h1>
      <p className="text-xl">{item.title}</p>
    </div>
  ))}
</div>


      {/* 2 Large Cards Section */}
<div className="flex flex-wrap justify-center gap-8 sm:gap-10 pt-20 px-2 sm:px-4 lg:px-6 mb-10">
  {card2Data.map((item, idx) => (
    <div
      key={idx}
      className="w-full sm:w-[600px] lg:w-[750px] xl:w-[800px] min-h-[600px] bg-black rounded-[12px] border border-white p-8 sm:p-10 pb-10 flex flex-col justify-start items-start text-left"
    >
      {/* Heading - Left Aligned */}
      <h1 className="font-bold text-[36px] sm:text-[42px] lg:text-[48px]">{item.Heading}</h1>

      {/* Image - Increased Size & Alignment Fixed */}
      <div className="h-full w-full flex justify-center items-center mt-auto">
        <Image
          src={item.Image}
          height={450} 
          width={650}  
          className="max-w-full max-h-[450px] object-contain p-[0px] mt-2" 
          alt="image"
        />
      </div>
    </div>
  ))}
</div>
    </div>
  );
}
