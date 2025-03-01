import React from "react";

export default function Applications() {
  const data = [
    {
      Heading: "Job Title",
      role: [
        "Senior Product Designer",
        "Frontend Developer",
        "UX Research Intern",
      ],
    },

    {
      Heading: "Company",
      company: ["Google", "Microsoft", "Apple"],
    },

    {
      Heading: "Job Status",
      status: ["In Review", "Shortlisted", "Rejected"],
    },

    {
      Heading: "Date Applied",
      Dateapplied: ["Jan 15, 2024", "Jan 12, 2024", "Jan 10, 2024"],
    },
  ];

  return (
    <div className="bg-black text-white lg:px-[72px] md:px-16 sm:px-16  px-5 pb-20">
      <div className="bg-custom-gradient-2 hover:bg-custom-gradient h-auto w-full flex flex-wrap justify-center items-center border border-gray-500 rounded-[10px]">
        {data.map((item, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/4 p-4">
            <div className="p-4 rounded-md flex flex-col justify-center items-center">
              <h3 className="text-xl font-bold mb-2 text-center">
                {item.Heading}
              </h3>
              <ul className="space-y-2 text-center">
                {(
                  item.role ||
                  item.company ||
                  item.status ||
                  item.Dateapplied
                ).map((value, subIndex) => (
                  <li
                    key={subIndex}
                    className="text-sm"
                    style={{
                      backgroundColor:
                        item.Heading === "Job Status"
                          ? value === "In Review"
                            ? "#EAB308"
                            : value === "Shortlisted"
                            ? "#22C525"
                            : value === "Rejected"
                            ? "#F22525"
                            : "transparent"
                          : "transparent",
                      borderRadius:
                        item.Heading === "Job Status" ? "20px" : "0px", // Added missing commas
                      fontSize: item.Heading === "Job Status" ? "10px" : "14px", // Added missing commas
                      padding: "0 5px", // Add padding for better appearance
                      marginBottom: "10px", // Spacing between the list items
                      border:
                        item.Heading === "Job Status"
                          ? "2px solid"
                          : "transparent", // Add border to status items
                      borderColor:
                        value === "In Review"
                          ? "#EAB308"
                          : value === "Shortlisted"
                          ? "#22C525"
                          : value === "Rejected"
                          ? "#F22525"
                          : "transparent",
                    }}
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
