"use client";

import React, { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ApplyNowButton from "@/components/Buttons/ApplyNowbutton";
import EnrollNowButton from "@/components/Buttons/EnrollNowbutton";
import Image from "next/image";

const DataScienceAICoursePage: React.FC = () => {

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
            <div className="flex flex-col md:flex-row items-center justify-between px-8">
                {/* Left Side: Text Content */}
                <div className="md:w-1/2 text-center md:text-left text-top  mt-16 md:mt-[-128] md:ml-12">
                    <h1 className="text-6xl font-bold mb-8">
                        Become a Data Scientist <span className="text-purple-600"><br />& AI Expert</span>
                    </h1>
                    <p className="mt-4 mb-4 text-xl text-gray-300">
                        Dive into the world of data science and artificial intelligence. Learn the skills to process data, create predictive models, and deploy AI solutions across industries.
                    </p>
                    <EnrollNowButton />
                </div>

                {/* Right Side: Image Placeholder */}
                <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
                    <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
                        {/* Replace the div below with your actual image */}
                        <Image
                            src="/images/dsai.gif"
                            alt="Data Science & AI"
                            width={700}
                            height={700}
                            className="md:h-[700px] object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Program Highlights Section */}
            <div className="py-16 bg-black">
                <h2 className="text-4xl font-bold text-center text-white">Program Highlights</h2>
                <p className="mt-6 text-center text-white text-lg">
                    Master Data Science and AI to build intelligent systems and analyze complex datasets.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-28 mt-16 md:mt-32 px-8 justify-center items-center max-w-7xl mx-auto">
                    {[{
                        title: "Data Analysis & Visualization",
                        description: "Learn to analyze complex datasets using Python and tools like Pandas and Matplotlib, and create visualizations to present insights.",
                        icon: "/images/da.png",
                    },
                    {
                        title: "Machine Learning",
                        description: "Understand the core concepts of machine learning, from supervised learning to deep learning techniques, and implement them using popular libraries.",
                        icon: "/images/ml.png",
                    },
                    {
                        title: "AI & Deep Learning",
                        description: "Build powerful AI models with deep learning algorithms using frameworks like TensorFlow and PyTorch.",
                        icon: "/images/ai.png",
                    },
                    {
                        title: "Big Data Technologies",
                        description: "Learn how to work with large datasets and big data tools like Hadoop and Spark to analyze and process data at scale.",
                        icon: "/images/bigdata.png",
                    }].map((highlight, index) => (
                        <div
                            key={index}
                            className="relative hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 p-8 rounded-xl shadow-lg text-white flex flex-col justify-between md:h-[350px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-[85%_purple-500] border border-gray-700"
                        >
                            {/* Icon Section */}
                            <div className="space-y-14">
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 bg-opacity-10 rounded-full flex items-center justify-center">
                                        <Image
                                            src={highlight.icon}
                                            alt={`${highlight.title} Icon`}
                                            width={80} height={80}
                                            className="w-16 h-16"
                                        />
                                    </div>
                                    <h3 className="text-3xl font-semibold">{highlight.title}</h3>
                                </div>

                                {/* Description */}
                                <p className="text-white text-2xl leading-relaxed mt-24">
                                    {highlight.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Projects Section */}
            <section className="p-8 md:p-16 mb-16">
                <div className="flex flex-col items-center gap-6">
                    <h1 className="text-white text-3xl mt-40">Projects</h1>
                    <h1 className="text-white text-4xl font-bold mb-16 md:mb-40">Build Real-World AI & Data Science Solutions</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Project Cards */}
                    {[{
                        title: "Predictive Analytics System",
                        description: "Build a machine learning model to predict future trends based on historical data.",
                        technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
                        image: "/images/pas.png"
                    },
                    {
                        title: "AI Chatbot",
                        description: "Create an intelligent chatbot that understands natural language and responds in real-time.",
                        technologies: ["Python", "TensorFlow", "NLP"],
                        image: "/images/aibot.png"
                    },
                    {
                        title: "Recommendation Engine",
                        description: "Build a recommendation system using collaborative filtering and machine learning.",
                        technologies: ["Python", "Keras", "Numpy"],
                        image: "/images/receng.png" 
                    }].map((project, index) => (
                        <div
                            key={index}
                            className="relative hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 shadow-lg text-white flex flex-col justify-between md:h-[430px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] bg-gradient-to-b from-black to-purple-500 via-black border border-gray-700 rounded-3xl"
                        >
                            <div className="relative z-10">
                                <div className="w-full overflow-hidden rounded-t-2xl">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        width={560}
                                        height={280}
                                        className="w-full object-cover"
                                    />
                                </div>
                                <h1 className="text-white-400 text-[24px] font-bold p-4">
                                    {project.title}
                                </h1>
                                <p className="text-white-300 p-4">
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
            <div className="py-16 bg-black">
                <h2 className="text-4xl font-bold text-center text-white p-4">
                    Data Science & AI Course Details
                </h2>
                <p className="mt-4 text-white text-left max-w-7xl mx-auto p-6 text-2xl mb-20">
                    This course covers everything you need to become a proficient data scientist and AI expert. You&apos;ll learn data preprocessing, machine learning algorithms, deep learning, big data technologies, and how to apply AI models in real-world scenarios.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8 px-6 text-gray-300 p-8 md:ml-36">
                    {/* Item 1 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon1.png" alt="Mode Icon"  width={80} height={80} className="" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Mode of the Course</h4>
                            <p className="text-white text-xl">LIVE + Recordings + Projects</p>
                        </div>
                    </div>
                    {/* Item 2 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon2.png" alt="Lectures Icon" width={80} height={80} className="" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">No. of Lectures</h4>
                            <p className="text-white text-xl">120 LIVE lectures + Recordings [Project <br/> Solutions]</p>
                        </div>
                    </div>
                    {/* Item 3 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon3.png" alt="Recording Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Class Recording Provided</h4>
                            <p className="text-white text-xl">Yes [HD Quality]</p>
                        </div>
                    </div>
                    {/* Item 4 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon4.png" alt="Validity Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Doubt Classes</h4>
                        <p className="text-white text-xl">40 Doubt Sessions</p>
                        </div>
                    </div>
                    {/* Item 5 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon5.png" alt="Doubt Classes Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Course Validity</h4>
                        <p className="text-white text-xl">2 Years</p>

                        </div>
                    </div>
                    {/* Item 6 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon6.png" alt="Technologies Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Technologies Covered</h4>
                            <p className="text-white text-xl">HTML, CSS, JavaScript, React, Node.js</p>
                        </div>
                    </div>
                    {/* Item 7 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon7.png" alt="Start Date Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Class Starts On</h4>
                            <p className="text-white text-xl">25th April, 2024</p>
                        </div>
                    </div>
                    {/* Item 8 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon8.png" alt="Timings Icon" width={80} height={80} className="w-20 h-20" />
                        </div>
                        <div>
                        <h4 className="font-bold text-xl">Class Schedule</h4>
                        <p className="text-white text-xl">LIVE [Tuesday, Thursday, Saturday, Sunday]</p>
                                                    
                        </div>
                    </div>
                    {/* Item 9 */}
                    <div className="flex items-center space-x-4">
                        <div>
                            <Image src="/images/fullstackdevicon9.png" alt="Schedule Icon" width={80} height={80} className="w-20 h-20" />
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
            <section className="px-2">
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
        <div className="mb-10 text-center flex flex-col items-center justify-center md:ml-10">
          <h1 className="text-5xl font-bold mb-8 md:mt-44">
            Ready to Kickstart Your <span className="text-purple-600"><br/>Data Science & AI Career?</span>
          </h1>
          <p className="text-white text-2xl mt-4 text-center mb-16">
          Join us now and transform your passion for data science and AI into a successful career in tech.
          </p>
          <ApplyNowButton />
        </div>
      </div>
    </section>
            <Footer />
        </div>
    );
};

export default DataScienceAICoursePage;
