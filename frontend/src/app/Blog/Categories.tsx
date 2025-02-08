import React from "react";

export default function () {
  const data = [
    {
      image: "/images/b-8.png",
      title: "Web Development",
      description: "Latest frameworks and tools",
    },

    {
      image: "/images/b-9.png",
      title: "Machine Learning",
      description: "AI & Alogorithms",
    },

    {
      image: "/images/b-10.png",
      title: "Digital Marketing",
      description: "Growth Startegies",
    },

    {
      image: "/images/b-11.png",
      title: "Artificial Intelligence",
      description: "Next gen AI Solution",
    },

    {
      image: "/images/b-12.png",
      title: "CyberSecurity",
      description: "Security protocols",
    },
  ];
  return (
    <div className="sm:pl-20 sm:pr-20 bg-black text-white ">
      <h1 className="text-center text-xl font-bold pt-20">
        Featured Categories
      </h1>
      <p className="text-center text[12px] pt-5 pl-1 pr-1 sm:p-0">
        Explore the latest trend across the across different industires{" "}
      </p>

      <div className="flex flex-wrap pb-20 pt-20 gap-6 pl-20 sm:pl-0 ">
        {data.map((item, idx) => (
          <div className="flex h-[100px] w-[200px] " key={idx} >
            <div>
              <img src={item.image} className="h-12 w-12 pt-1" />
            </div>
            <div>
              <p className="pl-3 font-medium ">{item.title}</p>
              <p className="pl-3 text-[11px]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
