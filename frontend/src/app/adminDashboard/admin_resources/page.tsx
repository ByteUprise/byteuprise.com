"use client"; // Add this line to specify that this component runs on the client-side

import { MouseEvent } from "react";

import Head from "../admin_payment/head"; // Import the Head component
import Navigation from "../admin_payment/navigation"; // Import the Navigation component
import { MdOutlineFileUpload, MdDelete } from "react-icons/md";
import { FileText, Video } from "lucide-react";
import { FaEdit } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";

const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
  const button = e.currentTarget;
  const ripple = button.querySelector(".ripple") as HTMLElement;

  // Center the ripple effect on the button
  ripple.style.left = "10%";
  ripple.style.top = "20%";
  ripple.classList.add("animate-ripple");
};

const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
  const button = e.currentTarget;
  const ripple = button.querySelector(".ripple") as HTMLElement;
  ripple.classList.remove("animate-ripple");
};

// Simplified Button component

export default function ResourcesDashboard() {
  const Heading = ["TITLE", "AUTHOR", "STATUS", "ACTION"];

  const blogData = [
    {
      Title: "10 Tips for Better UX Design",
      Author: "Sarah Johnson",
      Status: "Published",
      Action: {
        icon: [<FaEdit key="edit" />, <MdDelete key="delete" />],
      },
    },

    {
      Title: "The Future Of Web Development ",
      Author: "Mike Chen",
      Status: "Draft",
      Action: {
        icon: [<FaEdit key="edit" />, <MdDelete key="delete" />],
      },
    },
  ];
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Head and Navigation */}
      <Head />
      <Navigation />

      {/* Main Content */}
      <main className="p-6 lg:px-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className="p-3 rounded-lg mr-4">
              <Image
                src="/images/resource.png"
                alt="File Text Icon"
                className="h-6 w-6"
                width={24}
                height={24}
              />
            </div>
            <div>
              <div className="text-sm text-gray-300">Total Resources</div>
              <div className="text-2xl font-bold">1,445</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className="p-3 rounded-lg mr-4">
              <Image
                src="/images/active.png"
                alt="Video Icon"
                className="h-6 w-6"
                width={24}
                height={24}
              />
            </div>
            <div>
              <div className="text-sm text-gray-300">Active Webinars</div>
              <div className="text-2xl font-bold">10</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className="p-3 rounded-lg mr-4">
              <Image
                src="/images/uplo.png"
                alt="Upload Icon"
                className="h-6 w-6"
                width={24}
                height={24}
              />
            </div>
            <div>
              <div className="text-sm text-gray-300">Recent Uploads</div>
              <div className="text-2xl font-bold">40</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className="p-3 rounded-lg mr-4">
              <Image
                src="/images/usr.png"
                alt="Users Icon"
                className="h-6 w-6"
                width={24}
                height={24}
              />
            </div>
            <div>
              <div className="text-sm text-gray-300">Total Users</div>
              <div className="text-2xl font-bold">5,678</div>
            </div>
          </div>
        </div>

        <div className="flex justify-start gap-4 py-4">
          <div className="mt-2">
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              Upload Resources{" "}
              <MdOutlineFileUpload
                className="text-[#8C52FF] ml-2 group-hover:text-white"
                size={20}
              />
            </button>
          </div>

          <div className="mt-2">
            <button
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-3 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              Manage Blogs
              <FaEdit
                className="text-[#8C52FF] ml-2 group-hover:text-white"
                size={20}
              />
            </button>
          </div>
        </div>

        {/* Resources Table */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Resources</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 text-xs font-medium text-gray-400">
                    TITLE
                  </th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">
                    TYPE
                  </th>
                  <th className="text-right py-3 text-xs font-medium text-gray-400">
                    ACTIONS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="bg-red-600 p-2 rounded mr-3">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">Getting Started Guide</div>
                        <div className="text-xs text-gray-400">15.2 MB</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">E-book</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-4">
                      <FaEdit size={25} />
                      <MdDelete size={25} className=" text-[#FF0000]" />
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="bg-purple-600 p-2 rounded mr-3">
                        <Video className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">Advanced Tutorial</div>
                        <div className="text-xs text-gray-400">245 MB</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">Video</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-4">
                      <FaEdit size={25} />
                      <MdDelete size={25} className=" text-[#FF0000]" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end gap-4 py-4">
            <div className="mt-2">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
              >
                <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                <FaArrowLeftLong
                  className="text-[#8C52FF] ml-2 group-hover:text-white mr-2"
                  size={15}
                />
                Previous
              </button>
            </div>

            <div className="mt-2">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
              >
                <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                Next
                <FaArrowRightLong
                  className="text-[#8C52FF] ml-2 group-hover:text-white"
                  size={15}
                />
              </button>
            </div>
          </div>
          <main className="p-6">
            {/* Blog Table */}
            <h2 className="text-xl font-bold mb-4">Blog Data</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800">
                    {Heading.map((heading, index) => (
                      <th
                        key={index}
                        className={`py-3 text-xs font-medium text-gray-400 text-left ${
                          heading === "ACTION" ? "text-right" : ""
                        }`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {blogData.map((blog, index) => (
                    <tr key={index} className="border-b border-zinc-800">
                      <td className="py-4">{blog.Title}</td>
                      <td className="py-4">{blog.Author}</td>
                      <td className="py-4">{blog.Status}</td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-4 ml-2 lg:ml-0 md:ml-0 sm:ml-0 lg:gap-2">
                          {blog.Action.icon.map((icon, idx) => (
                            <button
                              key={idx}
                              style={{ color: idx === 0 ? "white" : "#FF0000" }} // Apply custom color
                              className="text-2xl"
                            >
                              {icon}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </main>
          <div className="flex justify-end gap-4 py-4">
            <div className="mt-2">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
              >
                <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                <FaArrowLeftLong
                  className="text-[#8C52FF] ml-2 group-hover:text-white mr-2"
                  size={15}
                />
                Previous
              </button>
            </div>

            <div className="mt-2">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative inline-flex items-center border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
              >
                <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                Next
                <FaArrowRightLong
                  className="text-[#8C52FF] ml-2 group-hover:text-white"
                  size={15}
                />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
