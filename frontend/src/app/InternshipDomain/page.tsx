"use client";
import React from "react";
import Image from "next/image";
import { useRef, useState } from "react";
import { FaLaptopCode,FaAndroid,FaRobot,FaShieldAlt,FaGlobe,FaJava,FaBrain } from "react-icons/fa";
import { MdWork, MdTimer,MdDesignServices,} from "react-icons/md";
import { BiDollar } from "react-icons/bi";
import { SiDatabricks,SiPython, } from "react-icons/si";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";



interface SearchBarProps {
    placeholder?: string;
  }

 

const Domain: React.FC = ({ placeholder = "Search internships..." }) => {
    const [hover, setHover] = useState(false);


    const tagColors: Record<
    string,
    { bgColor: string; textColor: string }
  > = {
        "C++": {bgColor:"bg-blue-200" , textColor:"text-blue-500"},
        "C#": {bgColor:"bg-green-200", textColor:"text-green-500"},
        ".NET":{bgColor:"bg-purple-200", textColor:"text-purple-500"},
        "React": {bgColor:"bg-cyan-200", textColor:"text-cyan-500"},
        "Node.js": {bgColor:"bg-yellow-200", textColor:"text-yellow-500"},
        "CSS": {bgColor:"bg-pink-200", textColor:"text-pink-500"},
        "Flutter": {bgColor:"bg-teal-200", textColor:"text-teal-500"},
        "React Native": {bgColor:"bg-indigo-200" , textColor:"text-indigo-500"},
        "Kotlin": {bgColor:"bg-green-200", textColor:"text-green-500"},
        "Java": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "Android SDK": {bgColor:"bg-purple-200", textColor:"text-purple-500"},
        "Python": {bgColor:"bg-orange-200", textColor:"text-orange-500"},
        "TensorFlow":{ bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "PyTorch": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "R": {bgColor:"bg-green-200", textColor:"text-green-500"},
        "SQL": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "Figma": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "Sketch": {bgColor:"bg-purple-200", textColor:"text-purple-500"},
        "Adobe XD": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "Network Security": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "Cryptography": {bgColor:"bg-purple-200", textColor:"text-purple-500"},
        "Ethical Hacking": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "Django": {bgColor:"bg-green-200", textColor:"text-green-500"},
        "Flask": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "Data Analytics": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "Spring": {bgColor:"bg-green-200", textColor:"text-green-500"},
        "Hibernate":{bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "J2EE": {bgColor:"bg-red-200", textColor:"text-red-400"},
        "Deep Learning": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "NLP": {bgColor:"bg-green-200", textColor:"text-green-500"},
        "HTML": {bgColor:"bg-blue-200", textColor:"text-blue-500"},
        "Javascript": {bgColor:"bg-red-100", textColor:"text-red-400"},
        
      };
    const cards = [
        {
          title: "Software Development",
          subtitle: "Desktop & Enterprise Apps",
          positions: "120+ positions available",
          salary: "$700 - $1500 /month",
          duration: "4-6 months",
          tags: ["C++", "C#", ".NET"],
          icon: <FaLaptopCode className="text-white text-2xl" />,
        },
        {
          title: "Android Development",
          subtitle: "Mobile Apps",
          positions: "100+ positions available",
          salary: "$600 - $1200 /month",
          duration: "4-6 months",
          tags: ["Kotlin", "Java", "Android SDK"],
          icon: <FaAndroid className="text-2xl" />,
        },
        {
          title: "Machine Learning",
          subtitle: "AI & ML",
          positions: "80+ positions available",
          salary: "$800 - $1500 /month",
          duration: "6 months",
          tags: ["Python", "TensorFlow", "PyTorch"],
          icon: <FaRobot className="text-2xl" />,
        },
        {
            title: "Data Science",
            subtitle: "Data Analytics & Visualization",
            positions: "90+ positions available",
            salary: "$700 - $1400 /month",
            duration: "4-6 months",
            tags: ["Python", "R", "SQL"],
            icon: <SiDatabricks className="text-2xl" />,
          },
          {
            title: "UI /UX Design",
            subtitle: "User Internface & Experience",
            positions: "70+ positions available",
            salary: "$600 - $1200 /month",
            duration: "3-6 months",
            tags: ["Figma", "Adobe XD", "Sketch"],
            icon: <MdDesignServices className="text-2xl" />,
          },
          {
            title: "Cyber Security",
            subtitle: "Security & Network",
            positions: "60+ positions available",
            salary: "$800 - $1600 /month",
            duration: "4-6 months",
            tags: ["Network Security", "Cryptography", "Ethical Hacking"],
            icon: <FaShieldAlt className="text-2xl" />,
          },
          {
            title: "Python Programming",
            subtitle: "Backend & Scripting",
            positions: "95+ positions available",
            salary: "$600 - $1300 /month",
            duration: "3-6 months",
            tags: ["Django", "Flask", "Data Analytics"],
            icon: <SiPython className="text-2xl" />,
          },
          {
            title: "Java Programming",
            subtitle: "Enterprise Development",
            positions: "75+ positions available",
            salary: "$700 - $1400 /month",
            duration: "4-6 months",
            tags: ["Spring", "Hibernate", "J2EE"],
            icon: <FaJava className="text-2xl" />,
          },
          {
            title: "Artificail Intelligence",
            subtitle: "AI & Deep Learning",
            positions: "85+ positions available",
            salary: "$900 - $1800 /month",
            duration: "6 months",
            tags: ["Python", "Deep Learning", "NLP"],
            icon: <FaBrain className="text-2xl" />,
          },
          {
            title: "Web Development",
            subtitle: "Frontend & Backend",
            positions: "150+ positions available",
            salary: "$500 - $1000 /month",
            duration: "3-6 months",
            tags: ["HTML", "CSS", "Javascript"],
            icon: <FaLaptopCode className="text-white text-2xl" />,
          },
      ];
 

  return (
    <main className="bg-black text-white min-h-screen ">
          {/* Hero Section */}
         
         <Header/>
          
          <div className=" max-w-6xl h-[700px] mx-auto bg-[url('/Intern.gif')] bg-cover bg-center ">
          
          <button
      className="relative border-[1.5px] border-[#8357DA] rounded-full text-[#8357DA] text-xl py-2 px-[30px] overflow-hidden group transition-all duration-300 mt-[600px] ml-[460px]"
    >
      {/* Animated background */}
      <span
        className="absolute inset-0 bg-gradient-to-r from-[#8357DA] via-[#8357DA] to-[#8357DA] transform scale-x-0 group-hover:animate-left-to-right group-hover:origin-left group-hover:scale-x-100 transition-transform duration-500"
      ></span>

      {/* Text */}
      <span className="relative z-10 text-[#8357DA] group-hover:text-white transition-colors duration-300">
        Search Internships
      </span>

      {/* Icon */}
      <i
        className="bi bi-arrow-right ml-1 transition-transform ease-in-out duration-300 transform group-hover:translate-x-0 group-hover:opacity-100 -translate-x-6 opacity-0"
      />
    </button>
      
    
          </div>
        
         
    
          <section>
          {/* Search Section */}
          <div className="flex items-center bg-gray-800 border border-gray-500 h-[50px] px-4 py-2  max-w-7xl mt-[150px] ml-[120px] rounded-xl">
      <input
        type="text"
        placeholder={placeholder}
        className="bg-transparent text-gray-400 placeholder-gray-500 outline-none flex-grow"
      />
      <button className="text-gray-500 hover:text-gray-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.9 14.32a8 8 0 111.41-1.41l4.1 4.1a1 1 0 01-1.41 1.41l-4.1-4.1zM10 16a6 6 0 100-12 6 6 0 000 12z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
    </section>
     
<section>
    <div className="min-h-screen flex flex-wrap w-full items-center gap-8 p-6 ml-[100px] mt-[100px]">
      {cards.map((card, index) => (
        <div
          key={index}
          className="border border-gray-600 text-white rounded-xl p-6 w-[400px] shadow-lg bg-gradient-to-br bg-[length:150%] hover:bg-[length:110%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out    "
        >
          
            
          {/* Icon and Title */}
          <div className="flex items-center mb-4  ">
            <div className="bg-purple-500 p-3 rounded-full">{card.icon}</div>
            <div className="ml-4">
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="text-gray-400">{card.subtitle}</p>
            </div>
          </div>

          {/* Details */}
          <div className="mb-4">
            <p className="flex items-center text-gray-400">
              <span className="material-icons text-white mr-2"><MdWork className="mr-2 text-lg" /></span>
              {card.positions}
            </p>
            <p className="flex items-center text-gray-400">
              <span className="material-icons text-white mr-2"> <BiDollar className="mr-2 text-lg" /></span>
              {card.salary}
            </p>
            <p className="flex items-center text-gray-400">
              <span className="material-icons text-white mr-2"><MdTimer className="mr-2 text-lg" /></span>
              {card.duration}
            </p>
          </div>

          {/* Tags */}
          <div className="flex space-x-2">
            {card.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className={`px-3 py-1 rounded-full text-[12px] ${tagColors[tag]?.bgColor || "bg-gray-700"} ${tagColors[tag]?.textColor || "text-white"}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <button
      className="relative border-[1.5px] border-[#8357DA] rounded-full text-[#8357DA] px-5 text-2xs py-2 px-[120px] mr-6 overflow-hidden group transition-all duration-300 mt-[30px] "
    >
      {/* Animated background */}
      <span
        className="absolute inset-0 bg-gradient-to-r from-[#8357DA] via-[#8357DA] to-[#8357DA] transform scale-x-0 group-hover:animate-left-to-right group-hover:origin-left group-hover:scale-x-100 transition-transform duration-500"
      ></span>

      {/* Text */}
      <span className="relative z-10 text-[#8357DA] group-hover:text-white transition-colors duration-300">
       Apply Now
      </span>

      {/* Icon */}
      <i
        className="bi bi-arrow-right ml-1 transition-transform ease-in-out duration-300 transform group-hover:translate-x-0 group-hover:opacity-100 -translate-x-6 opacity-0"
      />
    </button>
      
        
          
        </div>
        

      ))}
     

    </div>
    </section>
     
    
         
    
         <Footer/>
         
         </main>
  );
};

export default Domain;
