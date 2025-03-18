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
    <div className="bg-black text-white pb-20 px-6">
      <h1 className="text-[20px] font-bold lg:text-[24px] mb-10 lg:px-16 md:px-16 sm:px-16 px-2 ">
        Applied Internship
      </h1>

      {/* Table Container */}
      <div className="overflow-x-auto mt-6 pl-2 pr-2">
        <table className="min-w-full table-auto text-sm">
          <thead >
            <tr className="text-center text-white">
              <th className="px-4 py-2">Internship</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Deadline</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {Data.map((item, index) => (
              <tr key={index} className="text-center text-white border-t border-[#2d2d2d]">
                {/* Internship Column */}
                <td className="px-4 py-2 lg:w-[250px]">
                  <div className="flex items-center justify-start gap-4">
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
                </td>

                {/* Status Column */}
                <td className="px-4 py-2">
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
                    className="flex justify-center items-center rounded-full text-[10px] py-1 mx-auto"
                  >
                    {item.status}
                  </div>
                </td>

                {/* Deadline Column */}
                <td className="px-4 py-2">
                  <p className="text-[12px]">{item.deadline}</p>
                </td>

                {/* Action Column */}
                <td className="px-4 py-2">
                  <button className="text-[12px] text-[#8C52FF]">{item.action}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
