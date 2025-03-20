"use client";

import React from "react";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";
import { useState } from "react";
import { Trash, Plus, Search } from "lucide-react";

export default function JobListingsTable() {
  const handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Mouse left button", event);
  };
  const handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Mouse entered", event.target);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;
  const jobs = [
    {
      title: "Senior Frontend Developer",
      category: "Engineering • Full-time",
      applications: 24,
      status: "Open",
      statusColor: "bg-green-500",
    },
    {
      title: "Product Designer",
      category: "Design • Contract",
      applications: 18,
      status: "Closed",
      statusColor: "bg-red-500",
    },
    {
      title: "Marketing Manager",
      category: "Marketing • Full-time",
      applications: 0,
      status: "Draft",
      statusColor: "bg-yellow-500",
    },
  ];

  return (
    <div className="bg-black text-white lg:px-16 pb-5 md:px-16 sm:px-16 px-[20px]">
      <div className="flex justify-between  mb-8 items-center mt-6">
        <div className="flex items-center space-x-2">
          <h2 className="text-2xl font-semibold">Posted Jobs</h2>
        </div>

        <div className="flex gap-4">
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
          >
            <span className="ripple absolute w-full h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 hover:opacity-0 transition-all duration-300"></span>
            <Search className="mr-2" size={24} />
            Browse Talent Pool
          </button>

          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative flex items-center border-[1px] border-[#8C52FF] hover:bg-[black] bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[white] hover:text-white"
          >
            <span className="ripple absolute w-full h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 hover:opacity-0 transition-all duration-300"></span>
            <Plus color="#FFFFFF" className="mr-2 border-white" size={24} />
            Post New Job
          </button>
        </div>
      </div>

      <section>
        <div
          className="bg-[#0f0f0f] text-white mb-10 shadow-lg border-gray-700
    w-full bg-custom-gradient-2 hover:bg-custom-gradient border flex flex-col items-start p-4 py-8 rounded-[10px]"
        >
          <div className="flex flex-col sm:flex-row items-center w-full mb-4 gap-3">
            <input
              type="text"
              placeholder="Search jobs..."
              className="bg-gray-900 text-white p-3 rounded-lg w-full sm:w-[80%] focus:outline-none border border-gray-700"
            />
            <div className="flex gap-2 w-full sm:w-auto ml-auto justify-end">
              <button className="bg-gray-800 p-3 w-full sm:w-36 rounded-lg border border-gray-700">
                All Status
              </button>
              <button className="bg-gray-800 p-3 w-full sm:w-36 rounded-lg border border-gray-700">
                Sort by
              </button>
            </div>
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-left text-white">
                <th className="p-3">Job Title</th>
                <th className="p-3">Applications</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr
                  key={index}
                  className={`${
                    index !== jobs.length - 1 ? "border-b border-gray-800" : ""
                  }`}
                >
                  <td className="p-3">
                    <div className="font-semibold text-white">{job.title}</div>
                    <div className="text-gray-400 text-sm">{job.category}</div>
                  </td>
                  <td className="p-3 text-white">{job.applications}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-lg text-sm text-black ${job.statusColor}`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-3">
                    <Image
                      src="/pen.png"
                      alt="pen Icon"
                      width={20}
                      height={8}
                    />
                    <Trash className="text-red-500 cursor-pointer" size={20} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination controls - Show only if there are more than one page */}
          {jobs.length > 0 && (
            <div className="flex items-center mt-4">
              <span className="mr-4 pl-4">
                Showing {currentPage * 3 - 2} to{" "}
                {Math.min(currentPage * 3, jobs.length)} of {jobs.length}{" "}
                results
              </span>
              <button
                className="bg-gray-800 p-3 border border-gray-700"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                &lt;
              </button>
              {[...Array(Math.ceil(jobs.length / 3))].map((_, page) => (
                <button
                  key={page}
                  className={`p-3 rounded-lg border border-gray-700 ${
                    currentPage === page + 1
                      ? "bg-purple-500 text-white"
                      : "bg-gray-800 text-white"
                  }`}
                  onClick={() => setCurrentPage(page + 1)}
                >
                  {page + 1}
                </button>
              ))}
              <button
                className="bg-gray-800 p-3 rounded-lg border border-gray-700"
                disabled={currentPage === Math.ceil(jobs.length / 3)}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                &gt;
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="w-full h-auto border border-gray-500 mt-5 rounded-[10px] relative">
        <input
          className="w-full h-auto bg-[#111315] text-white-500 px-8 py-2 rounded-[10px] focus:border-none focus:outline-none "
          placeholder="Seach job,companies or locations"
        />
        <IoSearch className="absolute left-2 top-3 text-white" />
      </div>
      <div className="flex flex-wrap gap-4 justify-between mt-4">
        <div className="flex flex-wrap gap-4">
          <div className="bg-[#111315] h-12 w-[150px] px-4 py-2 flex justify-center items-center">
            <p>All Skill</p>
          </div>

          <div className="bg-[#111315] h-12 w-[180px] px-4 py-2 flex justify-center items-center">
            <p>Experience Level</p>
          </div>

          <div className="bg-[#111315] h-12 w-[120px] px-4 py-2 flex justify-center items-center">
            <p>Availability</p>
          </div>

          <div className="bg-[#111315] h-12 w-[120px] px-4 py-2 flex justify-center items-center">
            <p>Location</p>
          </div>

          <div className="bg-[#111315] h-12 w-[80px] px-4 py-2 flex justify-center items-center">
            <p>Min $</p>
          </div>

          <div className="flex justify-center items-center">
            <p>-</p>
          </div>

          <div className="bg-[#111315] h-12 w-[80px] px-4 py-2 flex justify-center items-center">
            <p>Max $</p>
          </div>
        </div>

        <div className="bg-[#111315] h-12 w-[190px] px-4 py-2 flex justify-center items-center">
          <p>Sort by: Relevance</p>
        </div>
      </div>
    </div>
  );
}
