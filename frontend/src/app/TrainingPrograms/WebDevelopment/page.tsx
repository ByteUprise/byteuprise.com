"use client";

import React, { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ApplyNowButton from "@/components/Buttons/ApplyNowbutton";
import EnrollNowButton from "@/components/Buttons/EnrollNowbutton";
import Image from "next/image";
import Cource from "../cource";

const WebDevelopmentCoursePage: React.FC = () => {

// State to track hover state
const [hover, setHover] = useState(false);
const [gradientPosition, setGradientPosition] = useState({ x: 0, y: 0 });

// Handle mouse move to update the gradient position
const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
  const y = e.clientY - top;
  setGradientPosition({ x, y });
};

// Handle mouse enter and leave events to toggle the hover state
const handleMouseEnter = () => setHover(true);
const handleMouseLeave = () => setHover(false);

    return (
        <div className="bg-black text-white font-sans">
            {/* Header Section */}
            <Header />
            <div className="flex flex-col md:flex-row items-center justify-between  px-[20px] md:px-[105px]">
                {/* Left Side: Text Content */}
                <div className="md:w-1/2 text-center md:text-left text-top  mt-16 md:mt-[-128]">
                    <h1 className="text-[40px] text-center md:text-left md:text-6xl font-bold mb-8">
                        Become a  <span className="text-purple-600"><br />Web Developer</span>
                    </h1>
                    <p className="mt-4 mb-4 text-[20px]  text-center md:text-lef md::text-xl text-gray-300 text-justify">
                    Explore the world of web development and create visually stunning, high-performing websites. Master both front-end and back-end technologies to bring your ideas to life and achieve your goals!
                    </p>
                    <EnrollNowButton />
                </div>

                {/* Right Side: Image Placeholder */}
                <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
                    <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
                        {/* Replace the div below with your actual image */}
                        <Image
                            src="/images/webdevgif.gif"
                            alt="Web Development"
                            width={500}
                            height={500}
                            className=" object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Program Highlights Section */}
            <div className=" px-[20px] md:px-[105px] py-16 bg-black">
                <h2 className="text-[32px] md:text-4xl font-bold text-center text-white">Program Highlights</h2>
                <p className="mt-6 text-center text-white text-[16px] md:text-lg">
                    Master both front-end and back-end development to build professional-grade websites.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8  mt-16 md:mt-32  justify-center items-center max-w-7xl mx-auto">
                    {[{
                        title: "Front-end Development",
                        description: "Learn the core web technologies like HTML, CSS, JavaScript, and modern frameworks such as React to build responsive, user-friendly web interfaces.",
                        icon: "/images/fullstackdevfrontend.png",
                    },
                    {
                        title: "Back-end Development",
                        description: "Master server-side languages like Node.js, Express, and databases like MongoDB to create dynamic, data-driven websites.",
                        icon: "/images/fullstackdevbackend.png",
                    },
                    {
                        title: "Database Management",
                        description: "Learn how to design and manage databases for web applications, using both relational and NoSQL databases like MySQL and MongoDB.",
                        icon: "/images/fullstackdevdatabase.png",
                    },
                    {
                        title: "Version Control",
                        description: "Understand the importance of Git and GitHub to track your code, collaborate with others, and maintain version control for your projects.",
                        icon: "/images/uiuxOnDemand.png",
                    }].map((highlight, index) => (
                        <div
                            key={index}
                            className="relative  hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 p-8 rounded-xl shadow-lg text-white flex flex-col justify-between md:h-[350px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-[85%_purple-500] border border-gray-700 "
                        >
                            {/* Icon Section */}
                            <div className="space-y-8 md:space-y-14">
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 bg-opacity-10 rounded-full flex items-center justify-center">
                                        <Image
                                            src={highlight.icon}
                                            alt={`${highlight.title} Icon`}
                                            width={64}
                                            height={64}
                                            className=""
                                        />
                                    </div>
                                    <h3 className="text-[24px] md:text-3xl font-semibold">{highlight.title}</h3>
                                </div>

                                {/* Description */}
                                <p className="text-white text-[20px] md:text-2xl leading-relaxed mt-24">
                                    {highlight.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Projects Section */}
            <section className=" px-[20px] md:px-[105px] py-8 md:py-16 mb-16">
                <div className="flex flex-col items-center gap-6">
                    <h1 className="text-white text-[16px] md:text-3xl mt-40">Projects</h1>
                    <h1 className="text-white text-[32px] text-center md:text-4xl font-bold mb-16 md:mb-40">Build Real-World Applications</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Project Cards */}
                    {[{
                        title: "E-commerce Website",
                        description: "Create a fully functional e-commerce platform with shopping cart and payment processing.",
                        technologies: ["HTML", "CSS", "React", "Node.js", "MongoDB"],
                        image: "/images/fullstackdevimg1.png"
                    },
                    {
                        title: "Portfolio Website",
                        description: "Build your personal portfolio to showcase your skills, projects, and experience.",
                        technologies: ["HTML", "CSS", "JavaScript", "React"],
                        image: "/images/development.png" 
                    },
                    {
                        title: "Blog Platform",
                        description: "Create a blogging platform where users can write, share, and comment on blog posts.",
                        technologies: ["HTML", "CSS", "Node.js", "MongoDB"],
                        image: "/images/fullstackdevimg3.png"
                    }].map((project, index) => (
                        <div
                            key={index}
                            className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-b-xl shadow-lg text-white flex flex-col justify-between h-[430px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700"
                        >
                            <div className="relative z-10">
                                <div className="w-full overflow-hidden ">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        width={560}
                                        height={280}
                                        className="w-full object-cover"
                                    />
                                </div>
                                <h1 className="text-white-400 text-[24px] p-4">
                                    {project.title}
                                </h1>
                                <p className="text-white-300 text-[16px] p-4">
                                    {project.description}
                                </p>
                                {/* Stack Boxes */}
                                <div className="flex gap-2 p-4 flex-wrap">
                                    {project.technologies.map((tech, i) => (
                                        <div key={i} className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                                            {tech}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Course Details Section */}
            <div className="py-16 bg-black px-[20px] md:px-[105px]">
                <h2 className="text-[32px] md:text-4xl font-bold text-center text-white">
                     Web Development Course Details
                </h2>
                <p className="mt-4 text-white text-center md:text-left max-w-7xl mx-auto md:p-6 text-[16px] md:text-2xl mb-20">
                    This comprehensive course covers everything you need to know to become a proficient web developer. You&apos;ll learn frontend technologies like HTML, CSS, JavaScript, and React, as well as backend frameworks like Node.js and Express. With hands-on projects, you&apos;ll gain practical experience that will make you job-ready. 
                </p>
                <Cource/>
            </div>

            {/* Call to Action Section */}
            <section className="px-[20px] md:px-[105px]">
            <div
  className="mb-48 max-w-6xl mx-auto bg-zinc-950 flex lg:flex-row sm:flex-col items-center justify-center rounded-[50px] border-2 border-solid border-purple-800 shadow-lg md:p-10 relative mt-[100px]"
  onMouseMove={handleMouseMove}
  onMouseEnter={handleMouseEnter}  // Start glow on mouse enter
  onMouseLeave={handleMouseLeave}  // Remove glow on mouse leave
  style={{
    background: hover
      ? `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(90, 62, 148, 1), transparent 40%)`
      : 'transparent',  // Apply glow only when hovered
    transition: 'background 0.1s ease',
  }}
>
        {/* Top Section */}
        <div className="text-center flex flex-col items-center justify-center py-24">
          <h1 className="text-[32px] md:text-5xl font-bold">
            Ready to Kickstart Your <span className="text-purple-600"><br/>Web Development Career?</span>
          </h1>
          <p className="text-white text-[20px] md:text-2xl mt-6 mb-6 text-center">
          Join us now and transform your passion for coding into a successful career in tech.
          </p>
          <ApplyNowButton />
        </div>
      </div>
    </section>
            <Footer />
        </div>
    );
};

export default WebDevelopmentCoursePage;
