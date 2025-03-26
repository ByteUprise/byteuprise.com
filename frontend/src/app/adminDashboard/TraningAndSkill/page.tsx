'use client'
import { Search, BookText, Users, BarChart } from "lucide-react";
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import "../../../components/Buttons/Button.css";
import { Card, CardContent } from "@/app/adminDashboard/TraningAndSkill/card";
import { MouseEvent } from "react";
import Image from "next/image";
import Header from "@/app/adminDashboard/Head";


const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "30%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  }; 

const Dashboard = () => {
  const trainingPrograms = [
    { title: "Full Stack Development", duration: "12 weeks", enrollments: 45, status: "Open" },
    { title: "UI/UX Design Fundamentals", duration: "8 weeks", enrollments: 32, status: "Closed" },
  ];

  const analytics = [
    { title: "Active Programs", value: 12, icon: <BookText size={24} /> },
    { title: "Total Enrollments", value: 234, icon: <Users size={24} /> },
    { title: "Completion Rate", value: "78%", icon: <BarChart size={24} /> },
  ];

  const popularCourses = [
    { title: "React for Beginners", students: 150 },
    { title: "Advanced Node.js", students: 120 },
    { title: "CSS Mastery", students: 100 },
  ];

  const data = [
    { name: "Data Science", students: 20 },
    { name: "DevOps", students: 30 },
    { name: "UI/UX Design", students: 35 },
    { name: "Full Stack", students: 50 },
  ];

  return (
    
    <div className=" bg-black text-white p-6">
       <Header>
         {/* ✅ Children pass ho raha hai */}
      </Header>
     <div className="px-4 md:px-8 lg:px-12">
  <div className="mt-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
    {/* Left Section */}
    <section className="flex-1">
      <h1 className="text-2xl sm:text-3xl font-bold">Training & Skills Management</h1>
      <p className="text-white">Manage training programs and track skill development</p>
    </section>

    {/* Right Side Buttons */}
    <div className="flex flex-wrap justify-center sm:justify-end gap-4 mt-4 sm:mt-0">
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative flex items-center border-[1px] border-l-[#8C52FF] border-r-[#8C52FF]
         hover:bg-[#8C52FF] px-6 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
      >
        <span className="ripple absolute w-full h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 hover:opacity-0 transition-all duration-300"></span>
        Create Training Program
      </button>

      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative flex items-center border-[1px] border-[#8C52FF] bg-[#8C52FF] hover:bg-black px-6 py-2 rounded-full transition-all duration-300 overflow-hidden text-white"
      >
        <span className="ripple absolute w-full h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 hover:opacity-0 transition-all duration-300"></span>
        <Image src="/G.png" width={25} height={25} className="mr-2" alt="Google" />
        View Enrollments
      </button>
    </div>
  </div>
</div>

<div className="flex flex-col lg:flex-row min-h-screen bg-black text-white p-6">
  {/* LEFT SECTION */}
  <div className="w-full lg:w-3/4 space-y-6">
    
    {/* Training Programs */}
    <Card className="border-white bg-black bg-custom-gradient-2 border lg:w-full flex-col items-start">
      <CardContent>
        <div className="flex flex-col sm:flex-row justify-between items-center bg-black">
          <h2 className="text-xl font-bold mb-4 sm:mb-0">Training Programs</h2>
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search programs..." 
              className="bg-white p-2 pl-10 rounded-full w-full text-black focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
        </div>

        {/* Responsive Table Container */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-white bg-black text-left">
          <thead>
  <tr className="text-white border-b border-white">
    <th className="py-2 font-normal">Title</th>
    <th className="font-normal">Duration</th>
    <th className="font-normal">Enrollments</th>
    <th className="font-normal">Status</th>
    <th className="font-normal">Action</th>
  </tr>
</thead>

            <tbody>
              {trainingPrograms.map((program, index) => (
                <tr key={index} className="border-b border-black">
                  <td className="py-4">{program.title}</td>
                  <td className="py-4">{program.duration}</td>
                  <td className="py-4">{program.enrollments}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full ${program.status === "Open" ? "bg-green-600 text-white" : "bg-red-600 text-white"}`}>
                      {program.status}
                    </span>
                  </td>
                  <td className="flex gap-3 items-center py-4">
                    <button className="text-blue-400 hover:text-blue-600">
                      <img src="/G6.png" alt="Edit" className="w-4 h-6 cursor-pointer" />
                    </button>
                    <button className="text-red-400 hover:text-red-600">
                      <img src="/G7.png" alt="Delete" className="w-4 h-4 cursor-pointer" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>

    {/* Skill Roadmaps */}
    <Card className="border-white bg-custom-gradient-2 border lg:w-full flex-col items-start rounded">
      <CardContent>
        <h2 className="text-xl font-bold">Skill Roadmaps</h2>

  {/* Frontend Development Path */}
  <div className="mt-4 border rounded border-white p-4">
  <h3 className="font-semibold mb-5 flex justify-between text-sm md:text-base">
    Frontend Development Path
    <span className="text-gray-200 text-[10px] md:text-xs font-light">80% Completed</span>
  </h3>
  <div className="h-2 mb-5 rounded" style={{ width: "100%", background: "linear-gradient(to right, #8C52FF 80%, #ffffff 20%)" }}></div>
  <div className="flex justify-around items-center gap-x-1 md:gap-x-3">
    {[
      { img: "/G5.png", label: "HTML/CSS" },
      { img: "/G5.png", label: "JavaScript" },
      { img: "/G2.png", label: "React" },
      { img: "/G4.png", label: "Vue.js" },
      { img: "/g1.png", label: "Next.js" },
    ].map((item, index) => (
      <div key={index} className="flex flex-col items-center">
        <img src={item.img} alt={item.label} className="w-5 h-5 md:w-7 md:h-7 object-contain" />
        <span className="text-[10px] md:text-xs">{item.label}</span>
      </div>
    ))}
  </div>
</div>

{/* Backend Development Path */}
<div className="mt-4 border rounded border-white bg-custom-gradient-2 p-4">
  <h3 className="font-semibold mb-5 flex justify-between text-sm md:text-base">
    Backend Development Path
    <span className="text-gray-200 text-[10px] md:text-xs font-light">50% Completed</span>
  </h3>
  <div className="h-2 mb-5 rounded" style={{ width: "100%", background: "linear-gradient(to right, #8C52FF 50%, #ffffff 50%)" }}></div>
  <div className="flex justify-around items-center gap-x-1 md:gap-x-3">
    {[
      { img: "/G5.png", label: "Node.js" },
      { img: "/G3.png", label: "MongoDB" },
      { img: "/G4.png", label: "GraphQL" },
      { img: "/G4.png", label: "Docker" },
      { img: "/G4.png", label: "Kubernetes" },
    ].map((item, index) => (
      <div key={index} className="flex flex-col items-center">
        <img src={item.img} alt={item.label} className="w-5 h-5 md:w-7 md:h-7 object-contain" />
        <span className="text-[10px] md:text-xs">{item.label}</span>
      </div>
    ))}
  </div>
</div>

      </CardContent>
    </Card>
  </div>

  {/* RIGHT SIDEBAR */}
  <div className="w-full lg:w-1/4 lg:ml-6 space-y-6 mt-6 lg:mt-0">
    {/* Analytics Summary */}
    <div>
  <h2 className="text-xl font-bold mb-4">Analytics Summary</h2>
  <div className="space-y-4">
    
    {/* Total Enrollments */}
    <div className="flex items-center justify-between rounded-2xl relative overflow-hidden bg-custom-gradient-2 border border-black  lg:w-full p-4">
      <div>
        <p className="text-left">Total Enrollments</p>
        <p className="text-2xl ">12</p>
      </div>
      <div className="w-12 h-12 flex items-center justify-center bg-gray-500 rounded-full">
  <img src="/P3.png" alt="Active Users" className="w-5 h-5 object-contain" />
</div>
    </div>

    {/* Completed Courses */}
    <div className="flex items-center justify-between rounded-2xl relative overflow-hidden bg-custom-gradient-2 border border-black  lg:w-full p-4">
      <div>
        <p className="text-left">Completed Courses</p>
        <p className="text-2xl ">234</p>
      </div>
      <div className="w-12 h-12 flex items-center justify-center bg-gray-500 rounded-full">
  <img src="/P2.png" alt="Active Users" className="w-5 h-5 object-contain" />
</div>
    </div>

    {/* Active Users */}
    <div className="flex items-center justify-between rounded-2xl relative overflow-hidden bg-custom-gradient-2 border border-black lg:w-full p-4">
      <div>
        <p className="text-left">Active Users</p>
        <p className="text-2xl ">78%</p>
      </div>
      <div className="w-12 h-12 flex items-center justify-center bg-gray-500 rounded-full">
  <img src="/P4.png" alt="Active Users" className="w-5 h-5 object-contain" />
</div>
    </div>
  </div>
</div>

    {/* Popular Courses */}
    <h2 className="font-bold text-lg mb-4">Popular Courses</h2>
    <div className="bg-white rounded-3xl p-4 shadow-md text-black">
  <div className="w-full" style={{ height: "285px" }}> {/* ✅ Exact 3px Reduced */}
    <ResponsiveContainer width="100%" height="100%">
      <ReBarChart layout="vertical" data={data} margin={{ left: 30 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" width={100} />
        <Bar dataKey="students" fill="#8C52FF" barSize={25} /> {/* ✅ Custom Purple & Increased Thickness */}
      </ReBarChart>
    </ResponsiveContainer>
  </div>
</div>

  </div>
</div>

      </div>
     
  );
};

export default Dashboard;


