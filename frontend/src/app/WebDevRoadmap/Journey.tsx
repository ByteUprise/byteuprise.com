"use client";
import React from "react";
import { IoStar } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { MouseEvent } from "react";
import "../../components/Buttons/Button.css"
import "./Bullets.css"
import Image from "next/image";


export default function Journey() {
  const data = [
    {
      count: "1",
      title: "Introduction to Web Development",
      image: "/images/R-4.png",
      listData: [
        "Learn about HTTP and browsers",
        "Master text editors usage",
        "Command line basics",
        "Understanding how internet works",
        "Perfect for complete beginners",
      ],
      buttonText: "start Learning",
    },

    {
      count: "2",
      title: " Basic of Web Development",
      image: "/images/R-5.png",
      listData: [
        "Master HTML 5 elements",
        "CSS layouts and animations",
        "javaScript ES6+ fundamentals",
        "DOM Manipulation",
        "Build responsive static websites",
      ],
      buttonText: "Explore Basics",
    },
    {
      count: "3",
      title: "Intermediate Web Development",
      image: "/images/R-6.png",
      listData: [
        "CSS frameworks implementation",
        "Learn Sass preProcessing",
        "Advanced javaScript concepts",
        "Async programming",
        "RESTful APIs integration",
        "Version control with Git & Github",
      ],
      buttonText: "Level Up",
    },
    {
      count: "4",
      title: "Advanced Web Development",
      image: "/images/R-7.png",
      listData: [
        "React/Vue/Angular frameworks",
        "State management",
        "TypeScript implementation",
        "Testing methodologies",
        "CI/CD pipelines",
        "Modern build tools (Webpack/Vite)",
      ],
      buttonText: "Go Advanced",
    },
    {
      count: "5",
      title: "Full-Stack Development",
      image: "/images/R-8.png",
      listData: [
        "Node.js and Express",
        "SQL/NoSQL databases",
        "Authentication systems",
        "Security best practices",
        "Server deployment strategies",
      ],
      buttonText: "Master Full-Stack",
    },
    {
      count: "6",
      title: "Project Stage",
      image: "/images/R-9.png",
      listData: [
        "E-commerce site development",
        "Social media platforms",
        "Real-time applications",
        "Full-Stack application deployment",
      ],
      buttonText: "Start Project",
    },
    {
      count: "7",
      title: "Career Guidance",
      image: "/images/R-10.png",
      listData: [
        "Resume building techniques",
        "Technical Interview Preparation",
        "Coding challenges practice",
        "Salary negotiation skills",
        "Continuous learning strategies",
      ],
      buttonText: "Career Ready",
    },



  ];

    const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector('.ripple') as HTMLElement;
      
      // Center the ripple effect on the button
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
    <div className="bg-black text-white pt-40 pb-[50rem]">
      {/* HEADING PART */}
      <div className="flex justify-center items-center">
        <div>
          <h1 className="lg:text-[50px] font-bold text-[32px] text-center">
            Begin Your Web Dev Journey Today!
          </h1>
        </div>
        <div  className="pr-4">
          <Image
            src="/images/R-2.png"
            height={40}
            width={40}
            className="h-[40px] lg:w-[40px] md:w-[40px] sm:w-[40px] w-[60px]"
            alt="Logo"
          />
        </div>
      </div>

      <p className="text-center">
        Start your journey from zero to hero with our interactive roadmap. Join
        <br /> thousands of successful developers who&apos;ve followed this path!
        <IoStar className="text-yellow-400 inline-block text-xl ml-1 mb-1" />
      </p>

      {/* CARD PART */}
      <div className="lg:pl-16 lg:pr-16 mt-20 md:pl-16 md:pr-16 sm:pl-16 sm:pr-16 flex flex-wrap  justify-center lg:justify-start gap-4  ">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-custom-gradient-2 hover:bg-custom-gradient  rounded-lg  h-[520px] lg:w-[270px] md-w[95%] sm:w-[95%] w-[95%] border border-[#8C52FF] relative mt-8 "
          >
            <div className=" flex items-center  mt-4 lg:ml-6 sm:ml-12 md:ml-12 ml-6">
              <div>
                <h1 className="h-[60px] w-[60px] bg-[#8C52FF] rounded-[50%] text-[40px] font-bold text-center">
                  {item.count}
                </h1>
              </div>
              <div className="ml-2">
                <p className="text-[16px] font-semibold">{item.title}</p>
              </div>
            </div>

            <div className="mt-4">
              <Image
                src={item.image}
                height={100}
                width={100}
                className="h-[150px] w-[100%] lg:h-[150px] md:h-[200px] sm:h-[2-0px] "
                alt={item.title}
              />
            </div>

            <div className="">
              <ul className="list-disc mt-4 lg:ml-10 md:ml-20 sm:ml-20 custom-bullets ml-12  ">
                {item.listData.map((listItem, listIdx) => (
                  <li key={listIdx}>{listItem}</li>
                ))}
              </ul>
            </div>


                      <div className="main flex justify-center absolute bottom-2 lg:left-4 sm:left-12 md:left-12 ml-6 lg:ml-0 ">
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-10 py-2 rounded-s-full rounded-e-full m-2 transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                  >
                    <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%]  hover:opacity-0 transition-all duration-300"></span>

                    {item.buttonText}
                    <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                  </button>
                </div>
          </div>
        ))}
      </div>
    </div>
  );
}
