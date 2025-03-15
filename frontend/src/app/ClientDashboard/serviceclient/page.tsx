'use client'

import Head from '../Head';
import Image from 'next/image';
import { useState } from 'react';
import { Download, PinIcon, Plus } from "lucide-react";
import "../../../components/Buttons/Button.css";
import { MouseEvent } from "react";


const projects = [
  {
    id: 'PRJ-2024-001',
    name: 'Website Redesign Project',
    startDate: 'Jan 15, 2024',
    completionDate: 'Mar 15, 2024',
    progress: 60,
    status: 'In Progress',
    team: ['/team1.jpg', '/team2.jpg', '/team3.jpg'],
  },
  {
    id: 'PRJ-2024-002',
    name: 'Mobile App Development',
    startDate: 'Feb 1, 2024',
    completionDate: 'Apr 30, 2024',
    progress: 33,
    status: 'Under Review',
    team: ['/team1.jpg', '/team2.jpg', '/team3.jpg', '/team4.jpg'],
  },
];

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


export default function Home() {
  const [activeMenu, setActiveMenu] = useState('HIRING');
 

  return (
    <div className="min-h-screen bg-black text-white">
     <Head>
        <title>Dashboard</title>
      </Head>

      {/* Active Services Section */}
      <main className="p-6">
      <div className="flex justify-between  mb-8 items-center mt-6">
      <div className="flex items-center space-x-2">
      <Image src="/pin.png" alt="Download Icon" width={14} height={8} />
  <h2 className="text-2xl font-semibold">Active Services</h2>
</div>
<button
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
  className="group relative flex items-center border-[1px] border-[#8C52FF] bg-[#8C52FF] hover:bg-black px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-white hover:text-[#8C52FF]"
>
  <span className="ripple absolute w-full h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 hover:opacity-0 transition-all duration-300"></span>
  <Plus color="#FFFFFF" className="mr-2 border-white" size={24} />
  Book New Service
</button>


</div>
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="p-6 rounded-lg  text-white shadow-lg border border-gray-700 relative 
            bg-gradient-to-br from-black/50 via-transparent to-[#8C52FF]/50 
      before:absolute before:top-0 before:left-0 before:w-1/2 before:h-1/2 
      before:bg-black/40 before:rounded-tl-lg 
      after:absolute after:bottom-0 after:right-0 after:w-1/4 after:h-1/4 
      after:clip-path-none 
      hover:before:bg-black/50 
      transition-all duration-500">
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  project.status === 'In Progress' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
                }`}>
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-gray-400 mt-1">ID: {project.id}</p>
              <div className="grid grid-cols-3 gap-4 text-sm text-white mt-3">
                <div>
                  <p className="font-semibold">Start Date</p>
                  <p>{project.startDate}</p>
                </div>
                <div>
                  <p className="font-semibold">Estimated Completion</p>
                  <p>{project.completionDate}</p>
                </div>
                <div>
                  <p className="font-semibold">Team</p>
                  <div className="flex overflow-hidden">
  <Image src="/a6.png" alt="Team Member 1" width={32} height={32} 
    className="rounded-full border-2 border-gray-800" />
  
  <Image src="/a1.png" alt="Team Member 2" width={32} height={32} 
    className="rounded-full border-2 border-gray-800 -ml-2" />
  
  <Image src="/a3.png" alt="Team Member 3" width={32} height={32} 
    className="rounded-full border-2 border-gray-800 -ml-2" />
</div>
  </div>
      </div>

              {/* Progress Bar */}
      <p className="text-sm font-semibold mt-4">Project Timeline</p>
      <p className="text-right text-sm text-white mt-1">{project.progress}% Complete</p>
        <div className="w-full bg-gray-700 h-2 rounded-full mt-1">
            <div className="h-2 bg-purple-500 rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }}></div>
        </div>
         

           {/* Actions */}
        <div className="flex justify-start gap-4 items-center mt-4">
        <button
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
  className="group relative inline-flex items-center gap-2 justify-center border border-[#8C52FF] 
  bg-[#8C52FF] text-white px-10 py-2 rounded-full transition-all duration-300 overflow-hidden 
  hover:bg-black hover:border-gray-500 hover:text-[#8C52FF]"
>
  {/* Ripple Effect */}
  <span className="ripple absolute w-full h-full bg-white/20 rounded-full 
  -translate-x-[60%] -translate-y-[20%] opacity-100 group-hover:opacity-0 
  transition-all duration-300"></span>

  {/* Icon with proper spacing */}
  <Image src="/msg.png" alt="Download Icon" width={14} height={8} />

  {/* Text with hover color change */}
  <span className="ml-2 group-hover:text-[#8C52FF]">Send Message</span>
</button>
    
<button
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
  className="group relative inline-flex items-center gap-2 justify-center border border-gray-500 
  bg-black text-[#8C52FF] px-10 py-2 rounded-full transition-all duration-300 overflow-hidden 
  hover:bg-[#8C52FF] hover:border-[#8C52FF] hover:text-white"
>
  {/* Ripple Effect */}
  <span className="absolute inset-0 w-full h-full bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 
  opacity-100 group-hover:opacity-0 transition-all duration-300"></span>

  {/* Icon with proper spacing */}
  <Image src="/icon1.png" alt="Download Icon" width={14} height={18} className="w-[14px] h-[18px]" />

  {/* Text with hover effect */}
  <span className="ml-2 group-hover:text-white">Download File</span>
</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <div className="w-full text-center py-10 bg-black text-white">
  <h2 className="text-3xl text-white md:text-4xl font-bold">Our Professional Services</h2>
  <p className="mt-2 text-sm md:text-base text-white max-w-2xl mx-auto">
    Choose from our comprehensive range of professional services designed to meet your business needs.
  </p>
</div>

{/* card */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-black text-white">
  {[
    {
      title: "UI/UX Design",
      description:
        "Create intuitive and engaging user experiences with our expert UI/UX design services. We focus on user-centered design principles.",
      image: "/i8.png",
    },
    {
      title: "Web App Development",
      description:
        "Build powerful web applications using cutting-edge technologies and frameworks. Scalable and responsive solutions.",
      image: "/i1.png",
    },
    {
      title: "Mobile App Development",
      description:
        "Create native and cross-platform mobile applications that deliver exceptional user experiences on all devices.",
      image: "/i2.png",
    },
    {
      title: "E-commerce Solutions",
      description:
        "Develop robust e-commerce platforms with secure payment integration and seamless shopping experiences.",
      image: "/i3.png",
    },
    {
      title: "Digital Marketing & SEO",
      description:
        "Boost your online presence with our comprehensive digital marketing and SEO optimization services.",
      image: "/i4.png",
    },
    {
      title: "AI & Machine Learning",
      description:
        "Implement cutting-edge AI and machine learning solutions to transform your business processes.",
      image: "/i5.png",
    },
  ].map((service, index) => (
    <div
      key={index}
      className="relative bg-black border border-t-gray-600 border-b-[#8C52FF] border-l-gray-600 border-r-[#8C52FF] overflow-hidden shadow-lg 
         bg-gradient-to-br from-black/50 via-transparent to-[#8C52FF]/50 
      before:absolute before:top-0 before:left-0 before:w-1/2 before:h-1/2 
      before:bg-black/40 before:rounded-tl-lg 
      after:absolute after:bottom-0 after:right-0 after:w-1/4 after:h-1/4 
      after:clip-path-none 
      hover:before:bg-black/50 
      transition-all duration-500"
    >
      <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
      <div className="p-6 text-white">
        {/* Title with Larger Text and Fixed Height for Alignment */}
        <h3 className="text-2xl font-semibold leading-snug h-[60px] flex items-center text-white">
          {service.title}
        </h3>
        <p className="text-white text-base mt-2">{service.description}</p>
        <div className="flex justify-center items-center mt-6">
        <button
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-28 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
    >
      <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
     Book Now
    </button>
        </div>
      </div>
    </div>
  ))}
</div>

    </div>
  );
}
