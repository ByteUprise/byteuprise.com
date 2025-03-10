import React from "react";
import Image from "next/image";

export default function TopCard() {
  const data = [
    {
      title: "Ongoing Services ",
      count: "3",
      image: "/images/cl-1.png",
    },

    {
      title: "Completed Service",
      count: "5",
      image: "/images/cl-2.png",
    },

    {
      title: "Pending Invoices",
      count: "1",
      image: "/images/cl-3.png",
    },
  ];

  return (
    <div className="bg-black text-white lg:px-4 pb-5 pt-10">
      <section>
        <div className=" flex flex-wrap justify-center gap-4 items-center ">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 h-auto w-full lg:w-[32%]  rounded-[10px] flex justify-start"
            >
              <div className="flex lg:justify-start justify-center item-center   px-4 py-4 gap-3">
                <div
                  className="h-[60px] w-[60px] rounded-[10px] flex justify-center items-center mt-1"
                  style={{
                    background:
                      index === 1
                        ? "#22C55E"
                        : index === 2
                        ? "#EAB308"
                        : "#8C52FF",
                  }}
                >
                  <Image
                    src={item.image}
                    height={40}
                    width={40}
                    className="h-[40px] w-[40px]"
                    style={{
                      width: index === 2 ? "30px" : "40px",
                    }}
                    alt="Image"
                  />
                </div>
                <div>
                  <p className="text-[20px]">{item.title}</p>
                  <p className="text-[32px] font-bold ">{item.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
