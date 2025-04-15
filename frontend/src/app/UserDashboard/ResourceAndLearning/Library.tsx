import React from "react";
import Image from "next/image";
export default function Library() {
  const data = [
    {
      image: "/images/i-6.png",
      bookName: "Clean Code: A Handbook",
      writer: "Robert C. Martin",
    },

    {
      image: "/images/i-7.png",
      bookName: "Full-Stack Development",
      writer: "John Smith",
    },

    {
      image: "/images/i-8.png",
      bookName: "UI/UX Design Principles",
      writer: "Sarah Johnson",
    },

    {
      image: "/images/i-9.png",
      bookName: "Data Science Essential",
      writer: "Michael Brown",
    },

    {
      image: "/images/i-10.png",
      bookName: "Machine Learning Guide",
      writer: "Emily Davis",
    },

    {
      image: "/images/i-11.png",
      bookName: "Cloud Computing",
      writer: "David Wilson",
    },

  ];
  return (
    <div className="bg-black text-white pb-20">
      <div className="lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 pt-20 sm:pl-16 sm:pr-16">
        <h1 className=" text-[40px] mb-4 ml-4 lg:text-start md:text-start text-center">E-Books-Library</h1>

        <div className="flex flex-wrap justify-center gap-8">
          {data.map((item, index) => (
            <div className="h-[300px] w-[160px] " key={index}>
              <div>
                <Image src={item.image} alt="" width={150} height={200} className="h-[250px] w-[150px]"/>
              </div>
              <div>
                <p className="text-[12px] pl-2 font-bold">{item.bookName}</p>
                <p className="pl-2 text-[10px] opacity-[0.8]">{item.writer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}






