"use client"
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Search, UserSearch } from 'lucide-react';

interface Plan {
    title: string;
    description: string;
    duration: string;
    features: string[];
  }


export default function Hero(){
  const [hover, setHover] = useState(false);
  const [isInternship, setIsInternship] = useState(true);
  const [currentTech, setCurrentTech] = useState(0);
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const [activeTab, setActiveTab] = useState<string>("WEB DEVELOPMENT");

  const tabs: string[] = [
    "WEB DEVELOPMENT",
    "SOFTWARE DEVELOPMENT",
    "APP DEVELOPMENT",
    "MACHINE LEARNING",
    "VIEW ALL",
  ];
  
  const technologies: string[] = [
    "WEB DEVELOPMENT",
    "PYTHON",
    "ARTIFICIAL INTELLIGENCE",
    "CYBER SECURITY",
    "MACHINE LEARNING",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % technologies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [technologies.length]);

  const parallax = useCallback((e: MouseEvent) => {
    const buttons = Object.values(buttonRefs.current);
    buttons.forEach((button) => {
      if (button) {
        const x = (e.clientX / window.innerWidth) * 100 / 2;
        const y = (e.clientY / window.innerHeight) * 100 / 2;
        button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    });
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", parallax);
    return () => document.removeEventListener("mousemove", parallax);
  }, [parallax]);

  const internshipButtons = [
    { name: "Software Development", angle: 0 },
    { name: "Web Development", angle: 40 },
    { name: "Python", angle: 80 },
    { name: "Cyber Security", angle: 120 },
    { name: "UI/UX Designer", angle: 160 },
    { name: "Data Science", angle: 200 },
    { name: "Graphics Designer", angle: 240 },
    { name: "AI Developer", angle: 280 },
    { name: "Machine Learning", angle: 320 },
  ];

  const serviceButtons = [
    { name: "Web Design", angle: 0 },
    { name: "App Development", angle: 40 },
    { name: "Cloud Services", angle: 80 },
    { name: "Digital Marketing", angle: 120 },
    { name: "IT Consulting", angle: 160 },
    { name: "DevOps", angle: 200 },
    { name: "E-commerce", angle: 240 },
    { name: "Blockchain", angle: 280 },
    { name: "AI Solutions", angle: 320 },
  ];

  const calculatePosition = (angle: number, radius = 250) => ({
    left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
    top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
    transform: "translate(-50%, -50%)",
  });
  

  const [gradientPosition, setGradientPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Get mouse position relative to the div
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // x-coordinate within the div
    const y = e.clientY - rect.top; // y-coordinate within the div
  
    setGradientPosition({ x, y });
  };
  const scrollContainerRef = useRef<HTMLDivElement>(null);

const scrollLeft = () => {
  if (scrollContainerRef.current) {
    scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
  }
};

const scrollRight = () => {
  if (scrollContainerRef.current) {
    scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
  }
};

  return (
    <main className="bg-black min-h-screen">
      {/* Toggle Switch */}
      <div className="flex justify-center pt-8">
        <div className="relative inline-flex bg-zinc-900 rounded-full p-1 shadow-lg">
          <button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 relative z-10 ${
              isInternship ? "text-white" : "text-gray-400"
            }`}
            onClick={() => setIsInternship(true)}
          >
            INTERNSHIPS
          </button>
          <button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 relative z-10 ${
              !isInternship ? "text-white" : "text-gray-400"
            }`}
            onClick={() => setIsInternship(false)}
          >
            SERVICES
          </button>
          <div
            className="absolute inset-0 w-1/2 h-full bg-[#8357DA] rounded-full transition-transform duration-200"
            style={{ transform: `translateX(${isInternship ? "0%" : "100%"})` }}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column */}
          <section className="pt-10 lg:pt-0">
            <h1 className="uppercase text-4xl lg:text-5xl font-bold inter-800 text-white">
              CONNECTING YOU TO THE {" "}
              <span className="inter-100-italic text-white">WORLD</span>,<br />
              EXPLORE {" "}
              <span className="text-[#8357DA] transition-all duration-500">
                {technologies[currentTech]}
              </span>
            </h1>
            <p className="pt-8 inter-100 text-gray-400">
              Embark on a transformative journey with ByteUprise <br />
              Dreams evolve into skills, aspirations flourish into expertise. <br />
              Join us, where visionary paths converge into real-world mastery.
            </p>
            <div className="flex py-8">
              <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-[#8357DA] px-5 text-xs py-2 mr-6 hover:bg-[#8357DA] hover:text-white transition-all duration-300"
               onMouseEnter={() => setHover(true)}
               onMouseLeave={() => setHover(false)}
               >
                Read More
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
              <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-white"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                Contact Us
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center border-[1.5px] border-[#8357DA] rounded-s-3xl rounded-e-3xl w-[22rem] py-3">
              <section className="relative w-36 ms-3">
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud1.jpeg')] bg-cover bg-center absolute left-0 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud2.jpeg')] bg-cover bg-center absolute left-4 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud3.jpeg')] bg-cover bg-center absolute left-8 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud4.jpeg')] bg-cover bg-center absolute left-12 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud5.jpeg')] bg-cover bg-center absolute left-16 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud6.jpeg')] bg-cover bg-center absolute left-20 top-[-16px]"></div>
              </section>
              <section className="text-white">
                <h3>10,000+ Happy Students</h3>
              </section>
            </div>
          </section>

          {/* Right Column */}
          <section className="relative h-[600px] hidden lg:block">
            <button
              onClick={() => setIsInternship(!isInternship)}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl py-3 px-8 border-solid border-2 rounded-s-[30px] rounded-e-[30px] border-dashed text-white border-[#8357DA] hover:bg-[#8357DA] hover:text-white hover:border-solid transition-all duration-300 cursor-pointer z-10 ml-12 mt-8"
            >
              {isInternship ? "Internships" : "Services"}
            </button>

            {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
              
              <button
                key={index}
                ref={(ref) => {
                  if (ref) {
                    buttonRefs.current[button.name.toLowerCase()] = ref;
                  }
                }}
                className="absolute transition ease-in-out duration-300 text-xs inter-100-bold border-solid px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl text-white border-gray-600 hover:bg-[#8357DA] hover:text-white hover:border-[#8357DA] hover:scale-125 hover:px-6"
                style={calculatePosition(button.angle)}
              >
                {button.name}
              </button>
              
            ))}
          </section>
        </div>
      </div>      
     
    </main>
  );
};

