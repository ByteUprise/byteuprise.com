import React from "react";
import Image from "next/image";

export default function Internship() {
  const Data = [
    {
      Image: "/images/im-10.png",
      Title: "Software Engineering Intern",
      companyName: "TechCorp.inc.",
      status: "Accepted",
      deadline: "March 15, 2024",
      action: "View Details",
    },

    {
      Image: "/images/im-11.png",
      Title: "Data Science Intern",
      companyName: "FinanceAI Labs",
      status: "Under Review",
      deadline: "March 20, 2024",
      action: "View Details",
    },

    {
      Image: "/images/im-12.png",
      Title: "UX Design Intern",
      companyName: "Creative Solution",
      status: "Rejected",
      deadline: "March 25, 2024",
      action: "View Details",
    },
  ];

  return (
    <div className="bg-black text-white pb-20 px-4">
      <h1 className="text-[20px] font-bold lg:text-[24px] mb-10 lg:px-16 md:px-16 sm:px-16 px-2 ">
        Applied Internship
      </h1>

      {/* Header Row (Using Flex) */}
      <div className="flex justify-evenly flex-wrap text-sm lg:text-base font-semibold mb-4 lg:flex-row md:flex-row flex-col space-y-2">
        <div>
          <p className="lg:mr-20">Internship</p>
        </div>
        <div>
          <p>Status</p>
        </div>
        <div>
          <p className="lg:mr-24 md:mr-20">Deadline</p>
        </div>
        <div>
          <p className="lg:mr-28 md:mr-20">Action</p>
        </div>
      </div>

      {/* Internship Data Rows */}
      <div className="space-y-4 lg:px-16 md:px-16 sm:px-16 px-2">
        {Data.map((item, index) => (
          <div
            key={index}
            className="flex flex-wrap lg:flex-nowrap justify-between items-center py-4 border-b border-gray-500 lg:gap-24"
          >
            {/* Internship Column */}
            <div className="flex gap-4 mb-4 w-full sm:w-1/4 lg:ml-5">
              <Image
                src={item.Image}
                alt={item.Title}
                className="h-[40px] w-[40px] rounded-[5px]"
                height={40}
                width={40}
              />
              <div>
                <p className="text-[13px]">{item.Title}</p>
                <p className="text-[12px]">{item.companyName}</p>
              </div>
            </div>

            {/* Status Column */}
            <div
              style={{
                backgroundColor:
                  item.status === "Accepted"
                    ? "#26CB1D"
                    : item.status === "Under Review"
                    ? "#E4C90EEB"
                    : "#F80404",
                width: item.status === "Under Review" ? "80px" : "60px",
              }}
              className="h-[20px] flex justify-center items-center rounded-full mb-4 w-full sm:w-1/4 lg:mr-4"
            >
              <p className="text-[10px] ">{item.status}</p>
            </div>

            {/* Deadline Column */}
            <div className="w-full sm:w-1/4 mb-4">
              <p className="text-[12px] lg:ml-10">{item.deadline}</p>
            </div>

            {/* Action Column */}
            <div className="w-full sm:w-1/4">
              <button className="text-[12px] text-[#8C52FF]">
                {item.action}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
