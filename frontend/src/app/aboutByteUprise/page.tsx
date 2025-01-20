"use client";

import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import { FaCheck } from "react-icons/fa";


const AboutByteUprise: React.FC = () => {
    return (
        <div className="bg-black text-white">
            <Header />
            {/* Header Section */}
            <div className="text-center py-10">
                <h1 className="text-5xl font-bold">About ByteUprise</h1>
            </div>

            {/* About Section */}
            <div className="px-8 md:px-20 lg:px-40 py-10 flex flex-col lg:flex-row items-center lg:items-start gap-8">
                {/* Left Side: Image Collage */}
                {/* About Section Images Layout */}
                <div className="relative w-[600px] h-[600px]">
                    {/* Top Left Image */}
                    <div className="absolute top-[30] left-[-100]">
                        <img
                            src="/images/aboutusimg2.gif"
                            alt="Image 2"
                            className="w-48 h-48 object-cover rounded-lg"
                        />
                    </div>

                    {/* Top Center Image */}
                    <div className="absolute top-[4%] left-[20%]">
                        <img
                            src="/images/aboutusimg1.jpg"
                            alt="Image 1"
                            className="w-32 h-48 object-cover rounded-lg"
                        />
                    </div>

                    {/* Middle Center Image */}
                    <div className="absolute top-[9%] left-[44%]">
                        <img
                            src="/images/aboutusimg3.gif"
                            alt="people 3"
                            className="w-28 h-28 object-cover rounded-lg"
                        />
                    </div>

                    {/* Bottom Center Image */}
                    <div className="absolute bottom-[46%] left-[44%]">
                        <img
                            src="/images/aboutusimg5.gif"
                            alt="blue 5"
                            className="w-60 h-32 object-cover rounded-lg"
                        />
                    </div>

                    {/* Bottom Left Image */}
                    <div className="absolute bottom-[34%] left-[-40]">
                        <img
                            src="/images/aboutusimg4.gif"
                            alt="webimage 4"
                            className="w-72 h-40 object-cover rounded-lg"
                        />
                    </div>

                    {/* Bottom Right Image */}
                    <div className="absolute bottom-[16%] right-[13%]">
                        <img
                            src="/images/aboutusimg6.gif"
                            alt="eye 6"
                            className="w-64 h-40 object-cover rounded-lg"
                        />
                    </div>
                </div>


                {/* Right Side: Text Content */}
                <div className="flex-1">
                    <h2 className="text-3xl font-bold">
                        Welcome to ByteUprise where innovation fuels Aspiration!
                    </h2>
                    <p className="mt-4 text-white-400 leading-relaxed">
                        Welcome to ByteUprise, your ultimate destination for innovation tech education. At ByteUprise, we’re dedicated to reshaping teh learning experience by seamlessly integrating cutting-edge e-learning with practical internships, creating a dynamic environment where dreams evolve into tangible skills. Our carefully crafted courses, developed by industry experts, propel learners to the forefront of technological advancement, ensuring they stay ahead in the ever-changing digital landscape.

                    </p>
                    <p className="mt-4 mb-6 text-white-400 leading-relaxed">
                        ByteUprise isn’t just an educational platform, It’s a vibrant global community where the enthusiasts converge, collaborate, and innovate. Through our exclusive real-world internships, we bridge the gap between theory and practice, preparing learners for the challenges of the professional world.

                    </p>
                    <ReadMoreButton />
                </div>
            </div>



            {/* Features Section */}
            <div className="bg-black-800 py-10 px-8 md:px-20 lg:px-40">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Text Section */}
                    <div>
                        <h2 className="text-4xl font-bold text-white">
                            Empowering Growth, Igniting <br></br>Innovation
                        </h2>
                        <p className="mt-6 text-white-400">
                            Welcome to ByteUprise, where we're committed to empowering individuals
                            to reach new heights and fostering innovation that drives positive
                            change. At ByteUprise, we believe that learning should be accessible,
                            engaging, and transformative for all.
                        </p>
                        <h5 className="text-xl mt-4 font-semibold text-white">
                            Why ByteUprise?
                        </h5>
                        <ul className="mt-3 pl-6 text-white-400 space-y-2">
                            {[
                                "MSME Certified",
                                "Engaging Experiences",
                                "Expert Guidance",
                                "Community-Centric Approach",
                            ].map((item, index) => (
                                <li key={index} className="flex items-center">
                                    <FaCheck className="text-purple-500 mr-2" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Image Section */}
                    <div className="flex justify-center">
                        <img
                            src="/images/aboutusrobot.gif"
                            alt="ByteUprise Innovation"
                            className="max-w-full rounded-lg shadow-lg"
                        />
                    </div>
                </div>
            </div>


            {/* Certification Section */}
            <div className="py-40 px-8 md:px-20 lg:px-40">
                <h2 className="text-4xl font-bold">ByteUprise Certification</h2>
                <div className="flex justify-center gap-36 mt-20">
                    {/* Card 1 */}
                    <div className="bg-gray-800 p-14 rounded-md">
                        <img
                            src="/images/msmeimage.png"
                            alt="MSME"
                            className="w-32 h-44 mx-auto"
                        />
                        <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
                            MSME
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-gray-800 p-14 rounded-md">
                        <img
                            src="/images/msmeimage.png"
                            alt="MSME"
                            className="w-32 h-44 mx-auto"
                        />
                        <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
                            MSME
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-gray-800 p-14 rounded-md">
                        <img
                            src="/images/msmeimage.png"
                            alt="MSME"
                            className="w-32 h-44 mx-auto"
                        />
                        <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
                            MSME
                        </div>
                    </div>
                </div>
            </div>


            {/* Stats Section */}
            <div
                className="py-10 px-8 md:px-20 lg:px-40 text-white"
                style={{ backgroundColor: "#8C52FF" }}
            >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
                    {/* Card 1 */}
                    <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
                        <div className="flex justify-center">

                        </div>
                        <h3 className="text-4xl font-bold text-black">299</h3>
                        <p className="text-gray-700 mt-2">
                            Success in getting happy customer
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
                        <div className="flex justify-center">

                        </div>
                        <h3 className="text-4xl font-bold text-black">25</h3>
                        <p className="text-gray-700 mt-2">
                            Thousands of successful business      </p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
                        <div className="flex justify-center">

                        </div>
                        <h3 className="text-4xl font-bold text-black">120</h3>
                        <p className="text-gray-700 mt-2">
                            Total clients who love byteUprise
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
                        <div className="flex justify-center">

                        </div>
                        <h3 className="text-4xl font-bold text-black">5</h3>
                        <p className="text-gray-700 mt-2">


                            Stars reviews given by satisfied clients
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AboutByteUprise;
