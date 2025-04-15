import React from "react";
import Image from "next/image";

export default function Whyattend() {
  const data = [
    {
      id: 1,
      img: "/images/cardImg1.png",

      title: "Learn from industry experts",
      description:
        "Learning from industry expert enhances skills , expands networks and accelerates growth through insights hands-on practice and mentorship.",
    },

    {
      id: 2,
      img: "/images/cardImg2.png",
      title: "Get Hands on experience",
      description:
        "Getting hands on experience strengthens skills , builds confidence and deepens understanding through real world practice and problem solving.",
    },

    {
      id: 3,
      img: "/images/cardImg3.png",
      title: "Earn Certificate",
      description:
        "Earning certifications validates expertise , boosts credibility and opens up career opportunities by demonstrating specialized knowledge.",
    },
  ];

  return (
    <div className="bg-black py-8 px-[20px] md:px-[105px]">
      <h1 className="text-center text-white lg:text-[50px] md:text-[50px] text-[32px] font-bold pt-5 mb-[4rem]">
        Why Attend?
      </h1>
      <div className=" h-auto w-full flex flex-wrap gap-9 justify-center">
        {data.map((i) => (
          <div
            key={i.id}
            className="h-[325px] w-full sm:w-[325px] md:w-[325px] lg:w-[325px] border border-white rounded-[20px] mt-5 bg-custom-gradient-2 hover:bg-custom-gradient flex flex-col "
          >
            <div className="mt-8 ml-6">
              <Image src={i.img} alt={i.title} height={40} width={40} />
            </div>
            <p className="text-white pl-5 pt-6 font-bold text-lg ">{i.title}</p>
            <p className="text-white pl-5 pt-6 text-lg ">{i.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
