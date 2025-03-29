import React from "react";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";

export default function JobListing() {
  const Heading = ["Role", "Location", "Type", "Application", "Actions"];

  const programs = [
    {
      Role: "Frontend Dev",
      Location: "India",
      Type: "Paid",
      Status: "Active",
      Application: 14,
      Actions: [<FaRegEdit size={24} />, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Ux Designer",
      Location: "Bangalore",
      Type: "Pending",
      Status: "Active",
      Application: 5,
      Actions: [<FaRegEdit size={24} />, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Product Manager",
      Location: "Kerala",
      Type: "Pending",
      Status: "Active",
      Application: 45,
      Actions: [<FaRegEdit size={24} />, <RiDeleteBin6Fill size={24} />],
    },
    {
      Role: "Data Analyst",
      Location: "Arunachal Pradesh",
      Type: "Paid",
      Status: "Active",
      Application: 54,
      Actions: [<FaRegEdit size={24} />, <RiDeleteBin6Fill size={24} />],
    },
  ];

  return (
    <div className="bg-[#0C0618] text-white lg:px-16 px-4 pb-10">
      <section>
        <div>
          <div className="flex justify-between">
            <div>
              <h1 className="text-xl font-semibold">Job Listings</h1>
            </div>
            <div className="bg-[#8C52FF] rounded-[10px]">
              <button className="flex text-white items-center px-2 py-2">
                <span>
                  <IoMdAdd className="text-white mr-1" size={20} />{" "}
                </span>
                Create new Job
              </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="overflow-x-auto pt-2">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="border-b border-t">
                {Heading.map((heading, index) => (
                  <th
                    key={index}
                    className="px-4 py-2 text-left font-semibold text-sm"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {programs.map((program, index) => (
                <tr key={index} className="border-b">
                  <td className="px-4 py-2">{program.Role}</td>
                  <td className="px-4 py-2">{program.Location}</td>
                  <td className="px-4 py-2">
                    <div
                      className="h-6 w-16 rounded-[10px] flex justify-center items-center text-[12px]"
                      style={{
                        background:
                          program.Type === "Paid" ? "#22C55E" : "#FF0000",
                      }}
                    >
                      {program.Type}
                    </div>
                  </td>
                  <td className="px-4 py-2">{program.Application}</td>
                  <td className="px-4 py-2">
                    <div className="flex justify-start items-center space-x-2">
                      {program.Actions.map((action, idx) => (
                        <span
                          key={idx}
                          className="cursor-pointer"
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
      </section>
    </div>
  );
}
