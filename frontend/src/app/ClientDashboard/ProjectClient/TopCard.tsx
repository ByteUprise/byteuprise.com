import React from "react";
import { FaDownload } from "react-icons/fa6";
import Image from "next/image";
export default function TopCard() {
  const data = [
    {
      title: "Progress",
      count: "68%",
      progress: 68, // Add progress data for the first card
    },
    {
      title: "Tasks",
      count: "24/35",
      status: "completed Task",
    },
    {
      title: "Team Members",
      count: "13",
      status: "Active Members",
    },
    {
      title: "Timeline",
      count: "32 days",
      status: "Remaining",
    },
  ];

  const RecentTasks = [
    {
      Task: "Update user interface components",
      Status: "In Progress",
    },
    {
      Task: "Implement authentication System",
      Status: "Completed",
    },
    {
      Task: "Design database schema",
      Status: "High Priority",
    },
  ];

  const TeamMembers = [
    {
      image: "/images/p-1.png",
      Name: "Sarah Johnson",
      Position: "Lead Designer",
    },
    {
      image: "/images/p-2.png",
      Name: "Michael Chen",
      Position: "Senior Developer",
    },
    {
      image: "/images/p-3.png",
      Name: "David Kin",
      Position: "Backend Engineer",
    },
    {
      image: "/images/p-4.png",
      Name: "Emma Wilson",
      Position: "Product Manager",
    },
  ];

  const RecentDocuments = [
    {
      Image: "/images/p-6.png",
      Title: "Projects Requirement.pdf",
    },

    {
      Image: "/images/p-7.png",
      Title: "Technical Specification.doc",
    },

    {
      Image: "/images/p-8.png",
      Title: "UI mockups.fig",
    },

    {
      Image: "/images/p-9.png",
      Title: "Project Timeline.xlsx",
    },
  ];

  return (
    <div className="bg-black text-white overflow-x-hidden pb-20 px-4">
      <section>
        <div className="flex flex-wrap gap-4 justify-center items-center">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:pr-4 w-full lg:w-[22%] h-auto p-4"
            >
              <h3 className="text-[14px] ">{item.title}</h3>
              <p className="text-[32px] font-bold">{item.count}</p>

              {/* Only show the progress bar for the first card */}
              {index === 0 && item.progress !== undefined && (
                <div className="mt-2">
                  {/* Outer container with rounded corners */}
                  <div className="w-full h-2 bg-gray-600 rounded-[10px]">
                    {/* Inner progress bar with purple color */}
                    <div
                      className="h-full bg-[#8C52FF] rounded-[10px] transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {item.status && (
                <p className="text-sm text-[#8C52FF]">{item.status}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* RECENT TASKS AND TEAM MEMBERS WRAPPER */}
      <section className="mt-5">
        <div className="flex flex-wrap justify-center items-center gap-5 lg:px-12">
          {/* RECENT TASKS */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:w-[68%] w-full h-auto px-5 lg:h-[300px] lg:py-5 md:py-5 sm:py-5 py-10">
            <div className="flex flex-col w-full">
              <h2 className="text-2xl font-semibold mb-4 text-[#8C52FF]">
                Recent Tasks
              </h2>
              {RecentTasks.map((task, index) => (
                <div key={index} className="flex justify-between items-center mb-4">
                  <div className="text-[16px] w-[70%]">{task.Task}</div>
                  <div
                    style={{
                      backgroundColor:
                        index === 0
                          ? "#EAB308"
                          : index === 1
                          ? "#22C55E"
                          : index === 2
                          ? "#EF1C1C"
                          : "#8C52FF",
                    }}
                    className="text-white text-center text-[10px] rounded-[5px] w-[80px] h-auto py-1"
                  >
                    {task.Status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TEAM MEMBERS */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:w-[30%] w-full h-auto px-5 py-3">
            <div className="flex items-center flex-col w-full">
              <h2 className="text-2xl font-semibold mb-4 text-[#8C52FF]">
                Team Members
              </h2>
              {TeamMembers.map((member, index) => (
                <div key={index} className="flex justify-start items-center mb-4">
                  <div className="">
                    <Image
                      src={member.image}
                      alt={member.Name}
                      className="w-[60px] h-[40px]"
                      height={40}
                      width={60}
                    />
                  </div>
                  <div className="flex flex-col w-full ml-5">
                    <p className="text-[16px] font-semibold">{member.Name}</p>
                    <p className="text-[12px] text-white">{member.Position}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT TIMELINE AND RECENT DOCUMENTS WRAPPER */}
      <section className="mt-5">
        <div className="flex flex-wrap justify-center items-center gap-5 lg:px-12">
          {/* PROJECT TIMELINE */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:w-[68%] w-full px-5 lg:py-5 md:py-5 sm:py-5 py-10">
            <h3 className="pl-10 font-semibold text-[16px]">Project Timeline</h3>
            <div>
              <Image
                src="/images/p-5.png"
                alt="timeline-img"
                height={1200}
                width={1200}
                className="h-auto w-full"
              />
            </div>
          </div>

          
{/* RECENT DOCUMENTS */}
<div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:w-[30%] w-full px-5 py-5 lg:h-[340px]">
  <h2 className="text-2xl font-semibold mb-4 text-[#8C52FF]">
    Recent Documents
  </h2>
  {RecentDocuments.map((doc, index) => (
    <div key={index} className="flex justify-start items-center mb-4 mt-8">
      <div className="mr-4">
        <Image
          src={doc.Image}
          alt={doc.Title}
          className="w-[20px] h-[20px] object-cover"
          width={20}
          height={20}
        />
      </div>
      <div className="flex justify-between items-center w-full">
        <p className="text-[16px] ">{doc.Title}</p>
        <span className="ml-2">
          <FaDownload className="text-[#8C52FF]" />
        </span>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>
    </div>
  );
}
