"use client";

import React, { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ApplyNowButton from "@/components/Buttons/ApplyNowbutton";
import EnrollNowButton from "@/components/Buttons/EnrollNowbutton";
import Image from "next/image";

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
            <div className=" flex flex-col md:flex-row items-center justify-between px-8">
                {/* Left Side: Text Content */}
                <div className="md:w-1/2 text-center md:text-left text-top  mt-[-128] ">
                    <h1 className="text-6xl font-bold mb-8">
                        Master Full Stack <span className="text-purple-600"><br />Development</span>
                    </h1>
                    <p className="mt-4 mb-4 text-xl text-gray-300">
                        Comprehensive training that combines both front-end<br /> and back-end development. Learn to build fully functional web<br /> applications from start to finish.<br />
                    </p>
                    <EnrollNowButton />
                </div>

                {/* Right Side: Image Placeholder */}
                <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
                    <div className="w-[860px] h-[860px] rounded-lg flex items-center justify-center">
                        {/* Replace the div below with your actual image */}
                        <img
                            src="/images/fullstackdevmaster.gif"
                            alt="Image 2"
                            className="w-[700px] h-[700px] object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>



            {/* Program Highlights Section */}
            <div className="py-16 bg-black">
                <h2 className="text-4xl font-bold text-center text-white">Program Highlights</h2>
                <p className="mt-6 text-center text-white text-lg">
                    Master both front-end and back-end development skills
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-32 px-8 justify-center items-center max-w-6xl mx-auto">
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
                            className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 p-8 rounded-xl shadow-lg text-white flex flex-col justify-between h-[350px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-black via-[85%_purple-500] border border-gray-700 rounded-3xl"
                        >

                            {/* Icon Section */}
                            <div className="space-y-14">
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 bg-opacity-10 rounded-full flex items-center justify-center">
                                        <img
                                            src={highlight.icon}
                                            alt={`${highlight.title} Icon`}
                                            className="w-16 h-16"
                                        />
                                    </div>
                                    <h3 className="text-2xl font-semibold">{highlight.title}</h3>
                                </div>

                                {/* Description */}
                                <p className="text-gray-400 text-2xl leading-relaxed mt-24">
                                    {highlight.description}
                                </p>
                            </div>



                            {/* Hover Glow */}
                        </div>
                    ))}
                </div>

            </div>


            <section className="p-8 md:p-16 mb-16">
    <div className="flex flex-col items-center gap-6">
        <h1 className="text-white text-3xl mt-40">Projects</h1>
        <h1 className="text-white text-4xl font-bold mb-40">Hands-On Experience</h1>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* First Card */}
        <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-black via-[85%_purple-500] border border-gray-700 rounded-3xl">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
                <div className="w-full overflow-hidden rounded-t-2xl">
                    <Image
                        src="/images/fullstackdevimg1.png"
                        alt="E-commerce Platform"
                        width={560}
                        height={280}
                        className="w-full object-cover"
                    />
                </div>
                <h1 className="text-white-400 text-[24px] font-bold p-4">
                    E-commerce Platform
                </h1>
                <p className="text-white-300 p-4">
                    Develop an online shopping cart and payment system.
                </p>
                {/* Stack Boxes */}
                <div className="flex gap-2 p-4 flex-wrap">
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">React</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Node.js</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">MongoDB</div>
                </div>
            </div>
        </div>
        {/* Second Card */}
        <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-black via-[85%_purple-500] border border-gray-700 rounded-3xl">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
                <div className="w-full overflow-hidden rounded-t-2xl">
                    <Image
                        src="/images/fullstackdevimg2.png"
                        alt="Social Media Dashboard"
                        width={560}
                        height={280}
                        className="w-full object-cover"
                    />
                </div>
                <h1 className="text-white-400 text-[24px] font-bold p-4">
                    Social Media Dashboard
                </h1>
                <p className="text-white-300 p-4">
                    Create an analytics dashboard with real-time updates and visualization.
                </p>
                {/* Stack Boxes */}
                <div className="flex gap-2 p-4 mt-[-25] flex-wrap">
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Vue.js</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Express</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Socket.io</div>
                </div>
            </div>
        </div>
        {/* Third Card */}
        <div className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-xl shadow-lg text-white flex flex-col justify-between h-[390px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-black via-[85%_purple-500] border border-gray-700 rounded-3xl">
            <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
                <div className="w-full overflow-hidden rounded-t-2xl">
                    <Image
                        src="/images/fullstackdevimg3.png"
                        alt="Project Management App"
                        width={560}
                        height={280}
                        className="w-full object-cover"
                    />
                </div>
                <h1 className="text-white-400 text-[24px] font-bold p-4">
                    Project Management App
                </h1>
                <p className="text-white-300 p-4">
                    Develop a collaborative project management solution.
                </p>
                {/* Stack Boxes */}
                <div className="flex gap-2 p-4 flex-wrap">
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Angular</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Firebase</div>
                    <div className="px-3 py-1 bg-[#8C52FF] text-white text-xs font-bold rounded-md">Redux</div>
                </div>
            </div>
        </div>
    </div>
</section>



            {/* Course Details Section */}
            <div className="py-16 bg-black">
                <h2 className="text-4xl font-bold text-center text-white p-4">
                    Full Stack Web Development Course
                </h2>
                <p className="mt-4 text-white text-left max-w-7xl mx-auto p-6 text-2xl mb-20">
                    A comprehensive program that covers both frontend and backend web development. Learn modern technologies including HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. This course is designed for aspiring web developers and includes hands-on projects, real-world applications, and industry best practices. Perfect for beginners and those looking to transition into web development careers. </p>
                <div className="grid grid-cols-5 lg:grid-cols-2 gap-12 mt-8 px-6 text-gray-300 p-8 ml-36">
                    {/* Item 1 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon1.png" alt="Mode Icon" className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Mode of the Course</h4>
                            <p className="text-white text-xl">LIVE + Recordings + Projects</p>
                        </div>
                    </div>
                    {/* Item 2 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon2.png" alt="Lectures Icon" className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">No. of Lectures</h4>
                            <p className="text-white text-xl">120 LIVE lectures + Recordings [Project <br/> Solutions]</p>
                        </div>
                    </div>
                    {/* Item 3 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon3.png" alt="Recording Icon" className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Class Recording Provided</h4>
                            <p className="text-white text-xl">Yes [HD Quality]</p>
                        </div>
                    </div>
                    {/* Item 4 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon4.png" alt="Validity Icon" className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Doubt Classes</h4>
                        <p className="text-white text-xl">40 Doubt Sessions</p>
                        </div>
                    </div>
                    {/* Item 5 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon5.png" alt="Doubt Classes Icon" className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Course Validity</h4>
                        <p className="text-white text-xl">2 Years</p>

                        </div>
                    </div>
                    {/* Item 6 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon6.png" alt="Technologies Icon" className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Technologies Covered</h4>
                            <p className="text-white text-xl">HTML, CSS, JavaScript, React, Node.js</p>
                        </div>
                    </div>
                    {/* Item 7 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon7.png" alt="Start Date Icon" className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Class Starts On</h4>
                            <p className="text-white text-xl">25th April, 2024</p>
                        </div>
                    </div>
                    {/* Item 8 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon8.png" alt="Timings Icon" className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Class Schedule</h4>
                        <p className="text-white text-xl">LIVE [Tuesday, Thursday, Saturday, Sunday]</p>
                                                    
                        </div>
                    </div>
                    {/* Item 9 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <img src="/images/fullstackdevicon9.png" alt="Schedule Icon" className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Class Timings</h4>
                        <p className="text-white text-xl">7:00pm - 9:30pm</p>
                        </div>
                    </div>
                    {/* Blank Item */}
                    <div></div> {/* Blank div to maintain 5x2 grid structure */}
                </div>
            </div>



            {/* Call to Action Section */}
            <section>
            <div
  className="mb-48 max-w-6xl mx-auto bg-zinc-950 flex lg:flex-row sm:flex-col items-center rounded-[35px] border-2 border-solid border-purple-800 shadow-lg p-10 relative mt-[100px]"
  onMouseMove={handleMouseMove}
  onMouseEnter={handleMouseEnter}  // Start glow on mouse enter
  onMouseLeave={handleMouseLeave}  // Remove glow on mouse leave
  style={{
    background: hover
      ? `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(90, 62, 148, 0.73), transparent 80%)`
      : 'transparent',  // Apply glow only when hovered
    transition: 'background 0.1s ease',
  }}
>
                    {/* Top Section */}
                    <div className="mb-10 text-center flex flex-col items-center justify-center ml-52">
                        <h1 className="text-5xl font-bold mb-8 mt-44">
                            Ready To Start Your <span className="text-purple-600">Journey?</span>
                        </h1>
                        <p className="text-white text-2xl mt-4 text-center mb-16">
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
