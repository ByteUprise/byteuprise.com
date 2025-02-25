import React from "react";
import Image from "next/image";
export default function Webinar() {
  const data = [
    {
      image: "/images/i-12.png",
      title: "Building Scalable Application",
      time: "1 hour 15 min",
      description:
        "Learn how to design and implement scalable architecture for modern web applications. This session covers best practices, common pitfalls, and real-world examples.",
      userImage: "/images/i-14.png",
      username: "John Anderson",
      date: "Recorded on May 15, 2024",
    },

    {
        image: "/images/i-13.png",
        title: "Design System at scale",
        time: "55min",
        description:
          "Discover how to create and maintain effective design systems that scale across large organizations. Learn about component libraries, documentation, and team collaboration.",
        userImage: "/images/i-15.png",
        username: "Sarah chen ",
        date: "Recorded on May 10, 2024",
      },
  ];

  return (
    <div className="bg-black text-white pb-20">
      <div className="lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 sm:pl-16 sm:pr-16 pl-4 pr-4">
        <h1 className="text-[30px] mb-8">Recent Webinar</h1>

        <div className="">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] rounded-[20px] overflow-hidden lg:h-[220px] md:h-[220px] sm:h-[100%] mt-10"
            >
              <div className="flex flex-wrap p-[10px]"> {/* Reduced padding here */}
                {/* Image Section */}
                <div className="w-full sm:w-[300px] sm:h-[300px] flex-shrink-0 mb-4 sm:mb-0">
                  <Image
                    src={item.image}
                    height={300}
                    width={300}
                    className="w-full h-[200px] object-cover rounded-[15px]"
                    alt={item.title}
                  />
                </div>

                {/* Content Section */}
                <div className="flex-1 ml-4">
                  <div className="flex gap-4 item-center">
                    <p className="text-[20px] font-bold">{item.title}</p>
                    <p className="text-sm pt-1 text-[#8C52FF]">{item.time}</p>
                  </div>

                  <p className="text-sm mb-4 mt-2">{item.description}</p>

                  <div className="flex items-center gap-4 mt-10">
                    <div className="flex items-center gap-2">
                      <Image
                        src={item.userImage}
                        alt={item.username}
                        className="w-8 h- rounded-full object-cover "
                        height={32}
                        width={32}
                      />
                      <p className="text-[12px]">{item.username}</p>
                    </div>
                    <p className=" text-[#8C52FF] text-[12px]">{item.date}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
