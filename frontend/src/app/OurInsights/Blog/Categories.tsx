import React from "react";
import Image from "next/image";

export default function Categories () {
  const data = [
    {
      image: "/images/b-8.png",
      title: "Web Development",
      description: "Latest frameworks and tools",
    },
    {
      image: "/images/b-9.png",
      title: "Machine Learning",
      description: "AI & Algorithms",
    },
    {
      image: "/images/b-10.png",
      title: "Digital Marketing",
      description: "Growth Strategies",
    },
    {
      image: "/images/b-11.png",
      title: "Artificial Intelligence",
      description: "Next-gen AI Solutions",
    },
    {
      image: "/images/b-12.png",
      title: "Cybersecurity",
      description: "Security protocols",
    },
  ];

  return (
    <div className=" bg-black text-white md:px-16">
      <h1 className="text-center text-xl font-bold pt-20">
        Featured Categories
      </h1>
      <p className="text-center text-[12px] pt-5 pl-1 pr-1 sm:p-0">
        Explore the latest trend across the across different industires{" "}
      </p>

      <div className="flex  flex-wrap  items-center gap-4 justify-center md:justify-between pb-20 pt-20 px-12 ">
        {data.map((item, idx) => (
          <div className="flex  mt-4 " key={idx} >
            <div>
              <Image src={item.image} className="h-12 w-12 pt-1" alt="image"  height={48} width={48}/>
            </div>
            <div>
              <p className="md:pl-3 font-medium ">{item.title}</p>
              <p className="md:pl-3 text-[11px]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
