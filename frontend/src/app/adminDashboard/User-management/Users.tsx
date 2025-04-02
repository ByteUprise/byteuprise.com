'use client';
import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { IoMdAdd, IoMdMore } from "react-icons/io";
import Image from "next/image";

export default function Users() {
  const HeadData = [
    {
      image: "/images/U-1.png",
      heading: "Interns",
    },
    {
      image: "/images/U-2.png",
      heading: "Clients",
    },
    {
      image: "/images/U-3.png",
      heading: "Team Members",
    },
  ];

  const Button = [
    {
      Text: "Filter",
      Icon: <HiOutlineAdjustmentsHorizontal />,
    },
    {
      Text: "Roll",
      content: "All",
    },
    {
      Text: "Status",
      content: "All",
    },
    {
      Text: "Add User",
      Icon: <IoMdAdd />,
    },
  ];

  const TableHead = ["Name", "Email", "Role", "Status", "Action"];

  const TableData = [
    {
      image: "/images/U-4.png",
      name: "Diwakar",
      Email: "sarah.wilson@company.com",
      Role: "Product Designer",
      Status: "Active",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-5.png",
      name: "Diwakar",
      Email: "michael.chen@company.com",
      Role: "HR Manager",
      Status: "Active",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-6.png",
      name: "Diwakar",
      Email: "email.davis@company.com",
      Role: "Engineer",
      Status: "Active",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-7.png",
      name: "Diwakar",
      Email: "james.r@company.com",
      Role: "Full Stack Developer",
      Status: "Inactive",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-8.png",
      name: "Diwakar",
      Email: "lisa.@company.com",
      Role: "Frontend Developer",
      Status: "Pending",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-9.png",
      name: "Diwakar",
      Email: "lisa.t@company.com",
      Role: "Project Manager",
      Status: "Active",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-10.png",
      name: "Diwakar",
      Email: "james.r@company.com",
      Role: "Frontend Developer",
      Status: "Pending",
      Action: <IoMdMore />,
    },
    {
      image: "/images/U-11.png",
      name: "Diwakar",
      Email: "emily.davis@company.com",
      Role: "Frontend Developer",
      Status: "Pending",
      Action: <IoMdMore />,
    },
  ];

  const cardData = [
    {
      Heading: "Total Interns",
      Count: 78,
      image: "/images/U-12.png",
    },
    {
      Heading: "New this month",
      Count: 78,
      image: "/images/U-12.png",
    },
  ];

  // Set the first item as the selected item initially
  const [selectedItem, setSelectedItem] = useState<string>(HeadData[0].heading);

  // Handle click to set the selected item
  const handleItemClick = (heading: string) => {
    setSelectedItem(heading === selectedItem ? "" : heading); // Toggle selection
  };

  return (
    <div className="bg-black text-white lg:px-10 px-4 pb-10">
      <div className="flex flex-wrap justify-center lg:gap-16 gap-5">
        <section className="lg:w-[65%] w-full mt-10">
          {/* Header section with item selection */}
          <div className="flex gap-4 justify-start border-b white py-1 overflow-x-auto">
            {HeadData.map((item) => (
              <div
                key={item.heading}
                className={`flex items-center gap-2 px-4 py-1 rounded-md cursor-pointer ${
                  selectedItem === item.heading
                    ? "bg-[#8C52FF]"
                    : "bg-transparent"
                }`}
                onClick={() => handleItemClick(item.heading)}
              >
                <Image 
                  src={item.image}
                  alt={item.heading}
                  className="w-8 h-8 rounded-full"
                  height={32}
                  width={32}
                />
                <span>{item.heading}</span>
              </div>
            ))}
          </div>

          {/* Search input */}
          <div className="h-auto w-full mt-10 relative">
            <input
              placeholder="Search Interns"
              className="w-full h-[40px] rounded-[10px] bg-black text-white border border-white pl-10"
            />
            {/* Search icon inside the input */}
            <IoSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white text-xl" />
          </div>

          {/* Buttons Section */}
          <section className="mt-10">
            <div className="flex flex-wrap justify-between gap-4">
              {/* Other buttons */}
              <div className="flex flex-wrap gap-4">
                {Button.slice(0, 3).map((button, index) => (
                  <button
                    key={index}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-white text-black hover:bg-gray-100 transition"
                  >
                    {index === 0 && (
                      <span>{button.Text || `${button.Text}`}</span>
                    )}
                    {index !== 0 && (
                      <span>{`${button.Text} : ${button.content}`}</span>
                    )}
                    {button.Icon && (
                      <span className={`ml-2 ${index === 0 ? "order-last" : ""}`}>
                        {button.Icon}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Add User button */}
              <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#8C52FF] text-white hover:bg-purple-600 transition">
                <IoMdAdd />
                <span>Add User</span>
              </button>
            </div>
          </section>

          {/* User Table Structure */}
          <section>
            <div className="overflow-x-auto mt-2">
              <table className="min-w-full table-auto">
                {/* Table Header */}
                <thead>
                  <tr className="bg-[#8C52FF] text-white">
                    {TableHead.map((header) => (
                      <th
                        key={header}
                        className="py-3 px-4 text-left font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {TableData.map((data, index) => (
                    <tr
                      key={index}
                      className={`border-b ${
                        index % 2 === 0 ? "bg-black" : "bg-black"
                      }`}
                    >
                      {/* Name & Image */}
                      <td className="py-3 px-4 flex items-center gap-2">
                        <Image 
                          src={data.image}
                          alt={data.name}
                          className="w-10 h-10 rounded-full"
                          height={40}
                          width={40}
                        />
                        <span>{data.name}</span>
                      </td>
                      {/* Email */}
                      <td className="py-3 px-4">{data.Email}</td>
                      {/* Role */}
                      <td className="py-3 px-4">{data.Role}</td>
                      {/* Status with conditional styling */}
                      <td className="py-3 px-4">
                        {data.Status === "Active" ? (
                          <button
                            style={{
                              backgroundColor: "#DCFCE7",
                              color: "#166534",
                            }}
                            className="px-4 py-0 rounded-md"
                          >
                            {data.Status}
                          </button>
                        ) : data.Status === "Inactive" ? (
                          <button
                            style={{
                              backgroundColor: "#F3F4F6",
                              color: "#1F2937",
                            }}
                            className="px-2 py-0 rounded-md"
                          >
                            {data.Status}
                          </button>
                        ) : data.Status === "Pending" ? (
                          <button
                            style={{
                              backgroundColor: "#FEF9C3",
                              color: "#854D0E",
                            }}
                            className="px-2 py-0 rounded-md"
                          >
                            {data.Status}
                          </button>
                        ) : null}
                      </td>
                      {/* Action */}
                      <td className="py-3 px-4">{data.Action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        {/* Card Data Section */}
        <section className="lg:w-[25%] w-full lg:mt-20 mt-10 gap-4">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="bg-[#111315] p-6 rounded-lg flex justify-between items-center w-full gap-6 mt-2"
            >
              <div className="flex flex-col">
                <span className="text-white text-sm">{card.Heading}</span>
                <span className="text-white font-bold text-3xl pt-4">{card.Count}</span>
              </div>
              <div className="flex items-center bg-[#8C52FF] h-20 w-20 rounded-full justify-center overflow-hidden">
                <Image 
                  src={card.image}
                  alt={card.Heading}
                  className="h-10 w-10"
                  height={40}
                  width={40}
                />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}