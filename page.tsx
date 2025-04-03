"use client"; // Must be the first line


import React from "react";
import { Search,Plus, Bell, Settings } from "lucide-react";
import Image from "next/image";
import { handleMouseEnter, handleMouseLeave } from "@/app/Hiringclient/mouseEvents";
import Head from "../UserDashboard/Internships/Head";


// teamMembers Data

const talents = [
  {
    name: "Sarah Wilson",
    role: "Senior Frontend Developer",
    image: "/j1.png", // Replace with actual images
    skills: ["React", "TypeScript", "Next.js", "TailwindCSS"],
    description:
      "8+ years of experience building scalable web applications. Passionate about creating intuitive user interfaces and optimizing performance.",
    rate: "$85/hr",
  },
  {
    name: "Michael Chen",
    role: "UI/UX Designer",
    image: "/j6.png",
    skills: ["Figma", "Adobe XD", "Prototyping", "Design Systems"],
    description:
      "Award-winning designer specializing in user-centered design solutions. Created interfaces for Fortune 500 companies and startups alike.",
    rate: "$75/hr",
  },
  {
    name: "Emily Rodriguez",
    role: "Backend Developer",
    image: "/j2.png",
    skills: ["Node.js", "Python", "AWS", "MongoDB"],
    description:
      "Experienced in building robust backend systems and APIs. Strong focus on scalability and microservices architecture.",
    rate: "$95/hr",
  },
  {
    name: "David Smith",
    role: "Product Manager",
    image: "/j3.png",
    skills: ["Agile", "Scrum", "Strategy", "Leadership"],
    description:
      "10+ years experience in product management. Led successful launches for SaaS products and mobile applications.",
    rate: "$90/hr",
  },
  {
    name: "Jessica Lee",
    role: "Full Stack Developer",
    image: "/j4.png",
    skills: ["Vue.js", "Django", "PostgreSQL", "Docker"],
    description:
      "Full stack developer with expertise in both frontend and backend technologies. Specialized in building complete web solutions.",
    rate: "$88/hr",
  },
  {
    name: "Alex Kumar",
    role: "DevOps Engineer",
    image: "/j5.png",
    skills: ["Kubernetes", "Jenkins", "Terraform", "Azure"],
    description:
      "DevOps expert with strong focus on automation and CI/CD pipelines. Experience with cloud infrastructure and security.",
    rate: "$92/hr",
  },
];
// Function to assign colors to skill badges
const getSkillColor = (skill: string) => {
  const colorMap: { [key: string]: string } = {
   React: "bg-red-500",
    TypeScript: "bg-red-500",
   "Next.js": "bg-red-500",
    TailwindCSS: "bg-red-500",
   
    Figma: "bg-green-500",
    "Adobe XD": "bg-green-500",
Prototyping: "bg-green-500",
DesignSystems: "bg-green-500",

"Node.js": "bg-purple-500",
Python: "bg-purple-500",
AWS:"bg-purple-500",
MongoDB: "bg-purple-500",

Agile : "bg-blue-500",
Scrum: "bg-blue-500",
Strategy: "bg-blue-500",
Leadership : "bg-blue-500",

"Vue.js": "bg-yellow-500",
Django : "bg-yellow-500",
PostgreSQL : "bg-yellow-500",
Docker : "bg-yellow-500",

Kubernetes : "bg-pink-500",
Jenkins  : "bg-pink-500",
Terraform : "bg-pink-500",
Azure : "bg-pink-500",
  };

  return colorMap[skill] || "bg-green-500"; // Default to blue if not in predefined colors
};


export default function TalentCards() {
 
  return (
    <div className="bg-black min-h-screen text-white">
       <Head>
  <title>Dashboard</title>
</Head>


{/*new */}

    <div className="p-6 bg-black text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="text-xl font-semibold">Posted Jobs</h2>
        <div className="flex flex-wrap justify-center sm:justify-end gap-3">
          
          {/* Browse Talent Button */}
          <button
            className="group relative inline-flex border border-[#8C52FF] hover:bg-[#8C52FF] px-4 sm:px-6 py-2 rounded-full 
                      transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-xs sm:text-sm md:text-base"
          >
            <Search className="text-gray-400 mr-2" size={18} />
            Browse Talent Pool
          </button>

          {/* Post New Job Button */}
          <button
            className="group relative inline-flex border border-[#8C52FF] bg-[#8C52FF] hover:bg-black 
                      px-4 sm:px-6 py-2 rounded-full transition-all duration-300 overflow-hidden 
                      text-white text-xs sm:text-sm md:text-base"
          >
            <Plus className="text-white mr-2" size={18} />
            Post New Job
          </button>
          
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col  text-white sm:flex-row items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Search jobs..."
          className="w-full sm:w-auto flex-grow px-4 py-2 rounded-lg bg-[#3D3D3D] text-white border border-gray-700"
        />
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="px-4 py-2 bg-[#3D3D3D]rounded-lg text-white flex-grow">All Status</button>
          <button className="px-4 py-2 bg-[#3D3D3D] rounded-lg text-white flex-grow">Sort by</button>
        </div>
      </div>

      {/* Job Table */}
      <div className="overflow-x-auto">
        <div className="border border-gray-700 rounded-lg overflow-hidden">
          <table className="w-full text-sm sm:text-base">
            <thead>
              <tr className="bg-black text-gray-300">
                <th className="p-3 text-left">Job Title</th>
                <th className="p-3 text-center">Applications</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { title: "Senior Frontend Developer", category: "Engineering · Full-time", applications: 24, status: "Open", color: "bg-green-500" },
                { title: "Product Designer", category: "Design · Contract", applications: 18, status: "Closed", color: "bg-red-500" },
                { title: "Marketing Manager", category: "Marketing · Full-time", applications: 0, status: "Draft", color: "bg-yellow-500" }
              ].map((job, index) => (
                <tr key={index} className="border-t border-gray-700">
                  <td className="p-3">
                    <p className="font-semibold">{job.title}</p>
                    <p className="text-gray-400 text-sm">{job.category}</p>
                  </td>
                  <td className="p-3 text-center">{job.applications}</td>
                  <td className="p-3 text-center">
                    <span className={`px-3 py-1 rounded-lg text-black text-sm font-semibold ${job.color}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="p-3 text-center flex justify-center gap-3">
                    ✏️ 🗑️
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center gap-4 mt-4">
  <p className="text-white">Showing 1 to 3 of 12 results</p>
  <div className="flex gap-2">
    <button className="px-3 py-1 bg-gray-800 rounded text-white">&lt;</button>
    <button className="px-3 py-1 bg-purple-600 rounded text-white">1</button>
    <button className="px-3 py-1 bg-gray-800 rounded text-white">2</button>
    <button className="px-3 py-1 bg-gray-800 rounded text-white">3</button>
    <button className="px-3 py-1 bg-gray-800 rounded text-white">&gt;</button>
  </div>
</div>

    </div>
  
     
   

      {/* Search & Filters */}
      <div className="p-4 bg-black text-white">
  {/* 🔎 Search Bar */}
  <div className="flex items-center">
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search talents..."
        className="w-full px-4 py-2 pl-10 rounded bg-gray-900 text-white border border-gray-700"
      />
      <svg
        className="absolute left-3 top-2.5 text-gray-400"
        width="20"
        height="20"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm5.242-.757a7 7 0 1 1 1.415-1.415l2.829 2.829a1 1 0 1 1-1.414 1.414l-2.83-2.828Z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  </div>

  {/* 🛠 Filters Section */}
  <div className="flex flex-wrap justify-between items-center gap-2 mt-4">
    {/* Left Side Filters */}
    <div className="flex flex-wrap gap-2">
      <button className="px-4 py-2 bg-gray-800 rounded text-white">
        All Skills
      </button>
      <button className="px-4 py-2 bg-gray-800 rounded text-white">
        Experience Level
      </button>
      <button className="px-4 py-2 bg-gray-800 rounded text-white">
        Availability
      </button>
      <button className="px-4 py-2 bg-gray-800 rounded text-white">
        Location
      </button>
      <input
        type="text"
        placeholder="Min $"
        className="px-2 py-2 bg-gray-800 rounded w-16 text-center text-white"
      />
      <span className="text-gray-400">-</span>
      <input
        type="text"
        placeholder="Max $"
        className="px-2 py-2 bg-gray-800 rounded w-16 text-center text-white"
      />
    </div>

    {/* Right Side Sort Button */}
    <button className="px-4 py-2 bg-gray-800 rounded text-white">
      Sort by: Relevance
    </button>
  </div>
</div>

{/*Card*/}
<div className="mt-10  px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {talents.map((talent, index) => (
          <div
            key={index}
            className="p-6  border border-gray-700 bg-gradient-to-br from-black to-purple-900 shadow-lg transition-transform transform "
          >
            {/* Profile Image & Name */}
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={talent.image}
                alt={talent.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <h2 className="text-2xl font-semibold">{talent.name}</h2>
                <p className="text-lg text-white">{talent.role}</p>
              </div>
            </div>

            {/* Skills Section */}
            <div className="flex flex-wrap text-lg gap-2 mb-3">
              {talent.skills.map((skill, i) => (
                <span
                  key={i}
                  className={`px-2 py-1 text-sm rounded-full mb-4 text-white ${getSkillColor(skill)}`}
                >
                  {skill}
                </span>
              ))}
            </div>
 {/* Description */}
 <p className="text-lg text-gray-300 leading-relaxed mb-6">
              {talent.description}
            </p>
            {/* Hourly Rate on New Line */}
            <p className="text-2xl font-bold mb-6">{talent.rate}</p>


            {/* Button */}
            <div className="flex justify-center items-center mt-6">
  <button
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    className="group relative inline-flex border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-28 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
  >
    <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
    Apply Now
  </button>
</div>
          </div>
        ))}
      </div>
    </div>
  
    </div>
  );
}