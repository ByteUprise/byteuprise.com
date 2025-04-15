'use client'

import React, { MouseEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Custom Button Component
interface RippleButtonProps {
  text: string;
  href: string;
}

const RippleButton = ({ text, href }: RippleButtonProps) => {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector('.ripple') as HTMLElement;
    ripple.style.left = '10%';
    ripple.style.top = '20%';
    ripple.classList.add('animate-ripple');
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector('.ripple') as HTMLElement;
    ripple.classList.remove('animate-ripple');
  };

  return (
    <Link href={href} className="block mt-4">
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group text-[#8C52FF] text-sm md:text-base relative w-full inline-block border border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] px-6 py-2 rounded-full transition-all duration-300 overflow-hidden"
      >
        <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
        {text}
      </button>
    </Link>
  );
};

interface InternshipCard {
  id: number;
  title: string;
  icon: string;
  image: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
}

const internships: InternshipCard[] = [
  {
    id: 1,
    title: "Introduction to Web Development",
    icon: "🖥️",
    image: "/images/wd.png",
    features: [
      "Learn about HTTP and browsers",
      "Master text editors usage",
      "Command line basics",
      "Understanding how internet works",
      "Perfect for complete beginners"
    ],
    buttonText: "Start Learning →",
    buttonLink: "/learn/intro"
  },
  {
    id: 2,
    title: "Basics of Web Development",
    icon: "🎨",
    image: "/images/bwd.png",
    features: [
      "Master HTML5 elements",
      "CSS layouts and animations",
      "JavaScript ES6+ fundamentals",
      "DOM manipulation",
      "Build responsive static websites"
    ],
    buttonText: "Explore Basics →",
    buttonLink: "/learn/basics"
  },
  {
    id: 3,
    title: "Intermediate Web Development",
    icon: "💻",
    image: "/images/iwd.png",
    features: [
      "CSS frameworks implementation",
      "Learn Sass preprocessing",
      "Advanced JavaScript concepts",
      "Async programming",
      "RESTful APIs integration",
      "Version control with Git & GitHub"
    ],
    buttonText: "Level Up →",
    buttonLink: "/learn/intermediate"
  },
  {
    id: 4,
    title: "Advanced Web Development",
    icon: "⚛️",
    image: "/images/awd.png",
    features: [
      "React/Vue/Angular frameworks",
      "State management",
      "TypeScript implementation",
      "Testing methodologies",
      "CI/CD pipelines",
      "Modern build tools (Webpack/Vite)"
    ],
    buttonText: "Go Advanced →",
    buttonLink: "/learn/advanced"
  },
  {
    id: 5,
    title: "Full-Stack Development",
    icon: "🚀",
    image: "/images/fd.png",
    features: [
      "Node.js and Express",
      "SQL/NoSQL databases",
      "Authentication systems",
      "Security best practices",
      "Server deployment strategies"
    ],
    buttonText: "Master Full-Stack →",
    buttonLink: "/learn/fullstack"
  },
  {
    id: 6,
    title: "Project Stage",
    icon: "📊",
    image: "/images/ps.png",
    features: [
      "E-commerce site development",
      "Social media platforms",
      "Real-time applications",
      "Full-stack application deployment",
      "Modern tech stack implementation"
    ],
    buttonText: "Start Projects →",
    buttonLink: "/learn/projects"
  },
  {
    id: 7,
    title: "Career Guidance",
    icon: "💼",
    image: "/images/cg.png",
    features: [
      "Resume building techniques",
      "Technical interview preparation",
      "Coding challenges practice",
      "Salary negotiation skills",
      "Continuous learning strategies"
    ],
    buttonText: "Career Ready →",
    buttonLink: "/learn/career"
  }
];

const Page = () => {
  return (
    <div className="min-h-screen bg-[#030303] text-white p-4 md:p-8">
      <style jsx global>{`
        @keyframes ripple {
          0% {
            transform: translate(-60%, -20%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-60%, -20%) scale(4);
            opacity: 0;
          }
        }

        .animate-ripple {
          animation: ripple 1s ease-out;
        }

        .card {
          border-radius: 12px;
          border: 1.2px solid transparent;
          background: linear-gradient(#0A0A0A, #0A0A0A) padding-box,
                      linear-gradient(90deg, #313131 0%, #262626 63.1%, rgba(140, 82, 255, 0.4) 100%) border-box;
          overflow: hidden;
          position: relative;
        }
      `}</style>

      <div className="w-full mx-auto">
        <div className="bg-black p-4 md:p-8 text-center">
          <h1 className="lg:text-[60px] md:text-[50px] text-[32px] font-bold text-[#8C52FF] mb-4 max-w-full">
            Browse our internships
          </h1>
          
          <p className="text-center  lg:text-[24px] md:text-[24px] text-[16px] text-gray-300 mb-12 max-w-2xl mx-auto ">
            The internships below are not exhaustive, and may or may <br/> not be currently available, 
            but provide a <br/> taste of the various internships Google offers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {internships.map((internship) => (
            <div 
              key={internship.id}
              className=" relative  flex flex-col p-4 group  rounded-lg border-[1.7px] border-transparent bg-[linear-gradient(127.46deg,#000000_2.36%,#000000_74.42%,rgba(140,82,255,0)_104.87%)] before:absolute before:inset-0 before:-z-10 before:rounded-lg before:border-[1.7px] before:border-transparent before:bg-[linear-gradient(90deg,#313131_0%,#262626_63.1%,rgba(140,82,255,0.4)_100%)] before:[mask-composite:exclude] before:[-webkit-mask-composite:destination-out] transition-all duration-500 ease-in-out hover:bg-[#8C52FF] hover:before:opacity-0"
            >
              <div className="relative flex-grow">
                <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-[#A77BFF] blur-[100px] opacity-30 rounded-tl-full"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10  bg-[#8C52FF] rounded-full flex items-center justify-center mr-3 text-white text-lg">
                      {internship.id}
                    </div>
                    <h2 className="text-lg md:text-xl text-white">{internship.title}</h2>
                  </div>

                  <div className="h-32 md:h-40 bg-[#0F1115] rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <Image
                      src={internship.image} 
                      alt={internship.title} 
                      className="w-full h-full object-cover rounded-lg" 
                      width={100}
                      height={100}
                    />
                  </div>

                  <ul className="space-y-2 mb-6">
                    {internship.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-[#8C52FF] rounded-full mr-2"></span>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <RippleButton 
                text={internship.buttonText}
                href={internship.buttonLink}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-8 md:mt-12">
          <RippleButton 
            text="Explore all internships →"
            href="/internships/all"
          />
        </div>
      </div>
    </div>
  );
};

export default Page;