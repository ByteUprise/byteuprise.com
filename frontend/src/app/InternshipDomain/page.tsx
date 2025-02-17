"use client";
import React from "react";
import { FaLaptopCode,FaAndroid,FaRobot,FaShieldAlt,FaJava,FaBrain } from "react-icons/fa";
import { MdWork, MdTimer,MdDesignServices,} from "react-icons/md";
import { BiDollar } from "react-icons/bi";
import { SiDatabricks,SiPython, } from "react-icons/si";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import SearchInternship from '@/components/Buttons/SearchInternship'
import ApplyNow from '@/components/Buttons/ApplyNow'





 

const Domain: React.FC = () => {
    


    const tagColors: Record<
    string,
    { bgColor: string;}
  > = {
        "C++": {bgColor:"bg-[#EF1E1E]"},
        "C#": {bgColor:"bg-[#11A74F]"},
        ".NET":{bgColor:"bg-[#F4D60C]"},
        "CSS": {bgColor:"bg-[#11A74F]"},
        "Flutter": {bgColor:"bg-teal-200"},
        "Kotlin": {bgColor:"bg-[#FF5A01]"},
        "Java": {bgColor:"bg-[#FF11C7]"},
        "Android SDK": {bgColor:"bg-[#FF0101]"},
        "Python": {bgColor:"bg-[#1C61E1]"},
        "TensorFlow":{ bgColor:"bg-[#C52828]"},
        "PyTorch": {bgColor:"bg-[#27FB14BF]"},
        "R": {bgColor:"bg-[#F15C00]"},
        "SQL": {bgColor:"bg-[#01D278]"},
        "Figma": {bgColor:"bg-[#FF0092]"},
        "Sketch": {bgColor:"bg-[#079FB0]"},
        "Adobe XD": {bgColor:"bg-[#FF1500]"},
        "Network Security": {bgColor:"bg-[#1A4EF9]"},
        "Cryptography": {bgColor:"bg-[#E009CB]"},
        "Ethical Hacking": {bgColor:"bg-[#FF0000]"},
        "Django": {bgColor:"bg-[#FF2FA1]"},
        "Flask": {bgColor:"bg-[#0A893F]"},
        "Data Analytics": {bgColor:"bg-[#B432DF]"},
        "Spring": {bgColor:"bg-[#0051FF]"},
        "Hibernate":{bgColor:"bg-[#32D624E0]"},
        "J2EE": {bgColor:"bg-[#EF0A0A]"},
        "Deep Learning": {bgColor:"bg-[#E4CC10]"},
        "NLP": {bgColor:"bg-[#FF0040]"},
        "HTML": {bgColor:"bg-[#E009CB]"},
        "Javascript": {bgColor:"bg-[#EF2D2D]"},
        
      };
    const cards = [
        {
          title: "Software Development",
          subtitle: "Desktop & Enterprise Apps",
          positions: "120+ positions available",
          salary: "$700 - $1500 /month",
          duration: "4-6 months",
          tags: ["C++", "C#", ".NET"],
          icon: <FaLaptopCode className="text-white text-4xl" />,
        },
        {
          title: "Android Development",
          subtitle: "Mobile Apps",
          positions: "100+ positions available",
          salary: "$600 - $1200 /month",
          duration: "4-6 months",
          tags: ["Kotlin", "Java", "Android SDK"],
          icon: <FaAndroid className="text-4xl" />,
        },
        {
          title: "Machine Learning",
          subtitle: "AI & ML",
          positions: "80+ positions available",
          salary: "$800 - $1500 /month",
          duration: "6 months",
          tags: ["Python", "TensorFlow", "PyTorch"],
          icon: <FaRobot className="text-4xl" />,
        },
        {
            title: "Data Science",
            subtitle: "Data Analytics & Visualization",
            positions: "90+ positions available",
            salary: "$700 - $1400 /month",
            duration: "4-6 months",
            tags: ["Python", "R", "SQL"],
            icon: <SiDatabricks className="text-4xl" />,
          },
          {
            title: "UI /UX Design",
            subtitle: "User Internface & Experience",
            positions: "70+ positions available",
            salary: "$600 - $1200 /month",
            duration: "3-6 months",
            tags: ["Figma", "Adobe XD", "Sketch"],
            icon: <MdDesignServices className="text-4xl" />,
          },
          {
            title: "Cyber Security",
            subtitle: "Security & Network",
            positions: "60+ positions available",
            salary: "$800 - $1600 /month",
            duration: "4-6 months",
            tags: ["Network Security", "Cryptography", "Ethical Hacking"],
            icon: <FaShieldAlt className="text-4xl" />,
          },
          {
            title: "Python Programming",
            subtitle: "Backend & Scripting",
            positions: "95+ positions available",
            salary: "$600 - $1300 /month",
            duration: "3-6 months",
            tags: ["Django", "Flask", "Data Analytics"],
            icon: <SiPython className="text-4xl" />,
          },
          {
            title: "Java Programming",
            subtitle: "Enterprise Development",
            positions: "75+ positions available",
            salary: "$700 - $1400 /month",
            duration: "4-6 months",
            tags: ["Spring", "Hibernate", "J2EE"],
            icon: <FaJava className="text-4xl" />,
          },
          {
            title: "Artificail Intelligence",
            subtitle: "AI & Deep Learning",
            positions: "85+ positions available",
            salary: "$900 - $1800 /month",
            duration: "6 months",
            tags: ["Python", "Deep Learning", "NLP"],
            icon: <FaBrain className="text-4xl" />,
          },
          {
            title: "Web Development",
            subtitle: "Frontend & Backend",
            positions: "150+ positions available",
            salary: "$500 - $1000 /month",
            duration: "3-6 months",
            tags: ["HTML", "CSS", "Javascript"],
            icon: <FaLaptopCode className="text-white text-4xl" />,
          },
      ];
 

  return (
    <main className="bg-black text-white min-h-screen ">
          {/* Hero Section */}
         
         <Header/>
          
          <div className=" max-w-6xl h-[500px] md:h-[700px] px-2 mx-auto bg-[url('/Intern.gif')] bg-cover bg-center ">
          
          <SearchInternship/>
      
    
          </div>
        
         
    
          <section className="px-[20px] md:px-[105px]">
          {/* Search Section */}
          <div className="flex items-center justify-center bg-gray-800 border border-gray-500 h-[50px] py-2  w-full mt-[150px]  rounded-xl">
      <input
        type="text"
        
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
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-3 px-[20px] md:px-[105px] md:mt-[100px] ">
      {cards.map((card, index) => (
        <div
          key={index}
          className="border border-gray-600 text-white rounded-xl p-6 md:w-[400px] shadow-lg bg-gradient-to-br bg-[length:150%] hover:bg-[length:110%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out  mt-[50px] md:h-[350px]  "
        >
          
            
          {/* Icon and Title */}
          <div className="flex items-center mb-4 mt-[20px] ">
            <div className="bg-purple-500 p-6 rounded-2xl">{card.icon}</div>
            <div className="ml-4">
              <h3 className="text-2xl font-semibold">{card.title}</h3>
              <p className="text-[20px] text-gray-400">{card.subtitle}</p>
            </div>
          </div>

          {/* Details */}
          <div className="mb-4">
            <p className="flex items-center text-gray-400 text-[18px]">
              <span className="material-icons text-white mr-2"><MdWork className="mr-2 text-lg" /></span>
              {card.positions}
            </p>
            <p className="flex items-center text-gray-400 text-[18px]">
              <span className="material-icons text-white mr-2"> <BiDollar className="mr-2 text-lg" /></span>
              {card.salary}
            </p>
            <p className="flex items-center text-gray-400 text-[18px]">
              <span className="material-icons text-white mr-2"><MdTimer className="mr-2 text-lg" /></span>
              {card.duration}
            </p>
          </div>

          {/* Tags */}
          <div className="flex space-x-2">
            {card.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className={`px-3 py-1 rounded-full text-[12px] ${tagColors[tag]?.bgColor || "bg-gray-700"} text-white`}
              >
                {tag}
              </span>
            ))}
          </div>

          <ApplyNow/>
        
          
        </div>
        

      ))}
     

    </div>
    </section>
     
    
         
    
         <Footer/>
         
         </main>
  );
};

export default Domain;
