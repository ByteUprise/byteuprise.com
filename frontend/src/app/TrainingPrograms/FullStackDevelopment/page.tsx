"use client";

import React, { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ApplyNowButton from "@/components/Buttons/ApplyNowbutton";
import EnrollNowButton from "@/components/Buttons/EnrollNowbutton";
import Image from "next/image";
import Cource from "../cource";
const FullStackCoursePage: React.FC = () => {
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
      <div className=" flex flex-col md:flex-row items-center justify-between px-[105px]">
        {/* Left Side: Text Content */}
        <div className="md:w-1/2 text-center md:text-left text-top mt-16 md:mt-[-128] ">
          <h1 className="text-[40px]  text-center md:text-left md:text-6xl font-bold mb-8">
            Master Full Stack{" "}
            <span className="text-purple-600">
              <br />
              Development
            </span>
          </h1>
          <p className="mt-4 mb-4 text-[20px] text-justify md:text-left md:text-xl text-gray-300">
            Comprehensive training that combines both front-end
            <br /> and back-end development. Learn to build fully functional web
            <br /> applications from start to finish.
            <br />
          </p>
          <EnrollNowButton />
        </div>

        {/* Right Side: Image Placeholder */}
        <div className="md:w-1/2 flex justify-center ,d:mt-8 md:mt-0">
          <div className="w-full md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
            {/* Replace the div below with your actual image */}
            <Image
              src="/images/fullstackdevmaster.gif"
              alt="Image 2"
              width={1000}
              height={700}
              className=" object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Program Highlights Section */}
      <div className="py-16 bg-black px-[20px] md:px-[105px]">
        <h2 className="text-[32px] md:text-4xl font-bold text-center text-white">
          Program Highlights
        </h2>
        <p className="mt-6 text-center text-white text-[16px] md:text-lg">
          Master both front-end and back-end development skills
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8  mt-8 md:mt-32 justify-center items-center max-w-7xl mx-auto">
          {[
            {
              title: "Front-end Development",
              description:
                "Master HTML, CSS, JavaScript and modern frameworks like React to build responsive user interfaces.",
              icon: "/images/fullstackdevfrontend.png",
            },
            {
              title: "Back-end Development",
              description:
                "Learn server-side programming with Node.js, Express, and other popular frameworks.",
              icon: "/images/fullstackdevbackend.png",
            },
            {
              title: "Database Management",
              description:
                "Work with both SQL and NoSQL databases, including MongoDB and PostgreSQL.",
              icon: "/images/fullstackdevdatabase.png",
            },
            {
              title: "UI/UX Design",
              description:
                "Learn design principles and create beautiful, user-friendly interfaces.",
              icon: "/images/fullstackdevuiux.png",
            },
          ].map((highlight, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-black to-purple-700 via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 p-8 rounded-xl shadow-lg text-white flex flex-col justify-between md:h-[350px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700"
            >
              {/* Icon Section */}
              <div className="space-y-8 md:space-y-14">
                <div className="flex items-center gap-2">
                  <div className="w-20 h-20 bg-opacity-10 rounded-full flex items-center justify-center">
                    <Image
                      src={highlight.icon}
                      alt={`${highlight.title} Icon`}
                      width={80} height={80}
                      className="w-16 h-16"
                    />
                  </div>
                  <h3 className="text-[24px] md:text-3xl font-semibold">{highlight.title}</h3>
                </div>

                {/* Description */}
                <p className="text-white text-[20px] md:text-2xl leading-relaxed">
                  {highlight.description}
                </p>
              </div>

              {/* Hover Glow */}
            </div>
          ))}
        </div>
      </div>

      <section className="px-[20px] md:px-[105px] py-8 md:py-16 mb-16">
        <div className="flex flex-col items-center gap-6">
          <h1 className="text-white text-[16px] md:text-3xl mt-40">Projects</h1>
          <h1 className="text-white text-[32px] md:text-4xl text-center font-bold mb-16 md:mb-40">
            Hands-On Experience
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* First Card */}
          <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-b-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="w-full overflow-hidden ">
                <Image
                  src="/images/fullstackdevimg1.png"
                  alt="E-commerce Platform"
                  width={560}
                  height={280}
                  className="w-full object-cover"
                />
              </div>
              <h1 className="text-white-400 text-[24px]  p-4">
                E-commerce Platform
              </h1>
              <p className="text-white-300 text-[16px] p-4">
                Develop an online shopping cart and payment system.
              </p>
              {/* Stack Boxes */}
              <div className="flex gap-2 p-4 flex-wrap">
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  React
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Node.js
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  MongoDB
                </div>
              </div>
            </div>
          </div>
          {/* Second Card */}
          <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-b-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="w-full overflow-hidden ">
                <Image
                  src="/images/fullstackdevimg2.png"
                  alt="Social Media Dashboard"
                  width={560}
                  height={280}
                  className="w-full object-cover"
                />
              </div>
              <h1 className="text-white-400 text-[24px]  p-4">
                Social Media Dashboard
              </h1>
              <p className="text-white-300 text-[16px] p-4">
                Create an analytics dashboard with real-time updates and
                visualization.
              </p>
              {/* Stack Boxes */}
              <div className="flex gap-2 p-4 mt-[-25] flex-wrap">
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Vue.js
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Express
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Socket.io
                </div>
              </div>
            </div>
          </div>
          {/* Third Card */}
          <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-b-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="w-full overflow-hidden ">
                <Image
                  src="/images/fullstackdevimg3.png"
                  alt="Project Management App"
                  width={560}
                  height={280}
                  className="w-full object-cover"
                />
              </div>
              <h1 className="text-white-400 text-[24px]  p-4">
                Project Management App
              </h1>
              <p className="text-white-300 text-[16px] p-4">
                Develop a collaborative project management solution.
              </p>
              {/* Stack Boxes */}
              <div className="flex gap-2 p-4 flex-wrap">
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Angular
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Firebase
                </div>
                <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">
                  Redux
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Section */}
      <div className="py-16 bg-black px-[20px] md:px-[105px]">
        <h2 className="text-[32px] md:text-4xl font-bold text-center text-white p-4">
          Full Stack Web Development Course
        </h2>
        <p className="mt-4 text-white text-justify md:text-left max-w-7xl mx-auto text-[16px]  md:text-2xl mb-20">
          A comprehensive program that covers both frontend and backend web
          development. Learn modern technologies including HTML, CSS,
          JavaScript, React, Node.js, Express, and MongoDB. This course is
          designed for aspiring web developers and includes hands-on projects,
          real-world applications, and industry best practices. Perfect for
          beginners and those looking to transition into web development
          careers.{" "}
        </p>
        <Cource/>
        </div>

      {/* Call to Action Section */}
      <section className="px-[20px] md:px-[105px]">
        <div
          className="mb-48  max-w-6xl mx-auto bg-zinc-950 flex lg:flex-row sm:flex-col items-center justify-center rounded-[50px] border-2 border-solid border-purple-800 shadow-lg relative mt-[100px]"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter} // Start glow on mouse enter
          onMouseLeave={handleMouseLeave} // Remove glow on mouse leave
          style={{
            background: hover
              ? `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(90, 62, 148, 1), transparent 40%)`
              : "transparent", // Apply glow only when hovered
            transition: "background 0.1s ease",
          }}
        >
          {/* Top Section */}
          <div className="ext-center flex flex-col items-center justify-center py-32">
            <h1 className="text-[32px] md:text-5xl  text-center font-bold">
              Ready To Start Your{" "}
              <span className="text-purple-600">Journey?</span>
            </h1>
            <p className="text-white  text-[16px] md:text-2xl mt-6 mb-6 text-center ">
              Join your next cohort to transform your career in tech.
            </p>
            <ApplyNowButton />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default FullStackCoursePage;
