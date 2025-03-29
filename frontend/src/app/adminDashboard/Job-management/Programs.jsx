import React from "react";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

export default function Programs() {
  const Heading = ["Role", "Type", "Status", "Application", "Actions"];

  const programs = [
    {
      Role: "Frontend Dev",
      Type: "Paid",
      Status: "Active",
      Application: 14,
      Actions: [<FaRegEdit  size={24}/>, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Ux Designer",
      Type: "Pending",
      Status: "Active",
      Application: 5,
      Actions: [<FaRegEdit  size={24}/>, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Producut Manager",
      Type: "Pending",
      Status: "Active",
      Application: 45,
      Actions: [<FaRegEdit size={24} />, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Data Analyst",
      Type: "Paid",
      Status: "Active",
      Application: 54,
      Actions: [<FaRegEdit  size={24}/>, <RiDeleteBin6Fill size={24} />],
    },
  ];

  return (
    <div className="bg-[#0C0618] text-white pb-10 lg:px-16 px-4 pt-2">
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse ">
          <thead>
            <tr className="border-b border-t">
              {Heading.map((heading, index) => (
                <th
                  key={index}
                  className="px-4 py-2  text-left font-semibold text-sm"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {programs.map((program, index) => (
              <tr key={index} className="border-b ">
                <td className="px-4 py-2">{program.Role}</td>
                <td className="px-4 py-2">
                  <div
                    className=" h-6 w-16 rounded-[10px] flex justify-center items-center text-[12px]"
                    style={{
                      background:
                        program.Type === "Paid" ? "#22C55E" : "#FF0000",
                    }}
                  >
                    {program.Type}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <div className=" h-6 w-16 rounded-[5px] flex justify-center items-center text-[12px] bg-[#DCFCE7] text-[#166534]">
                    {program.Status}
                  </div>
                </td>
                <td className="px-4 py-2">{program.Application}</td>
                <td className="px-4 py-2">
                  <div className="flex justify-start items-center space-x-2">
                    {program.Actions.map((action, idx) => (
                      <span
                        key={idx}
                        className=" cursor-pointer "
                        style={{
                          color: idx === 0 ? "white" : "#FF0000",
                        }}
                        
                      >
                        {action}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


    </div>
  );
}
