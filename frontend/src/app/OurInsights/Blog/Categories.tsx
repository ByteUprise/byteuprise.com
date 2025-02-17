import React from "react";
import Image from "next/image";

export default function FeaturedCategories() {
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
    <div className="sm:px-20 px-5 bg-black text-white">
      <h1 className="text-center text-xl font-bold pt-20">
        Featured Categories
      </h1>
      <p className="text-center text-[12px] pt-5">
        Explore the latest trends across different industries
      </p>

      <div className="flex flex-wrap justify-center gap-6 pt-20 pb-20">
        {data.map((item, idx) => (
          <div
            className="flex h-[100px] w-[200px] items-center space-x-3"
            key={idx}
          >
            <Image src={item.image} alt={item.title} className="h-12 w-12" />
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-[11px]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
