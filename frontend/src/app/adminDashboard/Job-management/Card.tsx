import React from "react";
import { IoMdAdd } from "react-icons/io";
import Image from "next/image";

export default function Card() {
  const cardData = [
    {
      Heading: "Active Internship",
      Count: 78,
      image: "/images/J-1.png",
    },
    {
      Heading: "Active Job Listing",
      Count: 78,
      image: "/images/J-2.png",
    },
    {
      Heading: "Total Applications",
      Count: 45,
      image: "/images/J-3.png",
    },
  ];

  return (
    <div className="bg-[#0C0618] text-white">
      <div className="flex items-center justify-between sm:justify-center mb-6 flex-wrap lg:flex-row lg:items-center lg:space-x-48 py-10 lg:px-16 px-4">
        <h1 className="text-2xl font-bold py-4 ">Internships Program</h1>
        <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start lg:flex-nowrap lg:justify-start">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="p-4  rounded-lg text-left flex justify-between items-center w-full sm:w-1/2 md:w-1/3 bg-[#111315]"
            >
              <div>
                <h3 className="text-sm  whitespace-nowrap pb-2">{card.Heading}</h3>
                <p className="font-semibold text-xl">{card.Count} </p>
              </div>
              <div className="h-16 w-16 rounded-full bg-[#8C52FF] flex justify-center items-center ml-4">
                <Image 
                  src={card.image}
                  alt={card.Heading}
                  className="w-8 h-8"
                  height={32}
                  width={32}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <section>
        <div className="lg:px-16 px-4">
          <div className="flex justify-between">
            <div>
              <h1 className="font-bold text-xl">Internships Programs</h1>
            </div>
            <div className="bg-[#8C52FF] rounded-[10px]">
              <button className="flex text-white items-center px-2 py-2">
                <span><IoMdAdd className="text-white mr-1" size={20} /> </span>Create new Internship
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
