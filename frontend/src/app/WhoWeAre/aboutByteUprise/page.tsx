"use client";

import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

const AboutByteUprise: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      {/* Header Section */}
      <div className="text-center py-10">
        <h1 className="lg:text-[60px] font-bold text-[32px] mt-24">About ByteUprise</h1>
      </div>

      {/* About Section */}
      <div className="px-8 md:px-16 lg:ml-16 py-10 flex flex-col lg:flex-row items-center lg:items-start  ">
        {/* Left Side: Image Collage */}
        {/* About Section Images Layout */}
        <div className="relative w-[600px] h-[600px]">
          {/* Top Left Image */}
          <div className="absolute top-[30] left-[12%] md:left-[-100]">
            <Image
              src="/images/aboutusimg2.gif"
              alt="Image 2"
              className="md:w-48 md:h-48 object-cover rounded-lg"
              width={192} // Added width
              height={192} // Added height
            />
          </div>

          {/* Top Center Image */}
          <div className="absolute top-[2%] md:top-[4%] left-[38%] md:left-[20%]">
            <Image
              src="/images/aboutusimg1.jpg"
              alt="Image 1"
              className="w-32 h-48 object-cover rounded-lg"
              width={128} // Added width
              height={192} // Added height
            />
          </div>

          {/* Middle Center Image */}
          <div className="absolute top-[9%] left-[60%] md:left-[44%]">
            <Image
              src="/images/aboutusimg3.gif"
              alt="people 3"
              className="w-28 h-28 object-cover rounded-lg"
              width={112} // Added width
              height={112} // Added height
            />
          </div>

          {/* Bottom Center Image */}
          <div className="absolute bottom-[46%] left-[44%]">
            <Image
              src="/images/aboutusimg5.gif"
              alt="blue 5"
              className="w-48 h-28 md:w-60 md:h-32 object-cover rounded-lg"
              width={240} // Added width
              height={128} // Added height
            />
          </div>

          {/* Bottom Left Image */}
          <div className="absolute bottom-[34%] left-[170] md:left-[-40]">
            <Image
              src="/images/aboutusimg4.gif"
              alt="webimage 4"
              className="w-20 h-16 md:w-72 h-40 object-cover rounded-lg"
              width={288} // Added width
              height={160} // Added height
            />
          </div>

          {/* Bottom Right Image */}
          <div className="absolute bottom-[18%] md:bottom-[16%] right-[21%] md:right-[13%]">
            <Image
              src="/images/aboutusimg6.gif"
              alt="eye 6"
              className="w-52 h-30 md:w-64 md:h-40 object-cover rounded-lg"
              width={256} // Added width
              height={160} // Added height
            />
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="lg:w-[600px] lg:h-[600px]">
          <h2 className="lg:text-[40px] text-justify text-[24px] font-bold tracking-tight ">
          At ByteUprise, innovation fuels success and propels your aspirations.
          </h2>
          <p className="mt-4 text-white-400 text-justify  leading-relaxed text-[16px] lg:text-[20px] tracking-tight">
          Welcome to ByteUprise, the ultimate tech innovation educational center.

          At ByteUprise, we focus on changing integration of advanced e-learning 
          with real-life internships to build an environment in which dreams are 
          transformed into skills. Our courses are tailored by professionals in the 
          industry who ensure that learners remain proactively within the tackle box 
          of technology and that they are not too far ahead in the race. 
          At ByteUprise, we ensure to incorporate the best of resources and facilities 
          that constructs a safe and motivational workspace for the learners.


          </p>
          <p className="mt-4 mb-6 text-white-400 text-justify  leading-relaxed lg:text-[20px] text-[16px]">
          ByteUprise is a worldwide community where everyone has the right to learn, 
           work together, and create it's not only an educational platform. We consider
          obtaining practical experience to be a basic right rather than a privilege.
          We make sure that every student has the chance to transform their knowledge
           into useful skills through ours practical internships, preparing them for a brighter future.
          </p>
          <ReadMoreButton />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-black-800 py-10 px-10 md:px-20 lg:px-20 lg:mt-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Text Section */}
          <div>
            <h2 className="lg:text-[40px] text-[24px] text-center md:text-left font-medium  text-white mt-10 lg:mt-32 ">
              Empowering Growth, Igniting <br></br>Innovation
            </h2>
            <p className="mt-10 text-md text-white-400 text-center md:text-left lg:text-[20px] text-[16px]">
              Welcome to ByteUprise, where we&apos;re committed to empowering
              individuals to reach new heights and fostering innovation that
              drives positive change. At ByteUprise, we believe that learning
              should be accessible, engaging, and transformative for all.
            </p>
            <h5 className=" mt-8 font-semibold text-center md:text-left text-white lg:text-[30px] text-[24px]">
              Why ByteUprise?
            </h5>
            <ul className="mt-5 pl-6 text-white-400 space-y-2">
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
          <div className="flex justify-center flex-wrap">
            <Image
              src="/images/aboutusrobot.gif"
              alt="ByteUprise Innovation"
              className="w-[450px] h-[350px] rounded-[70px] overflow-hidden shadow-lg"
              width={450} // Added width
              height={350} // Added height
            />
          </div>
        </div>
      </div>

      {/* Certification Section */}
      <div className="py-40 px-8 md:px-12 lg:px-16 text-center">
        <h2 className="lg:text-[50px] font-bold text-[32px]">ByteUprise Certification</h2>
        <div className="flex gap-20 mt-20 justify-center flex-wrap">
          {/* Card 1 */}
          
          <div className=" rounded-md">
            <Image
              src="/images/msmeimage.png"
              alt="MSME"
              className="w-100 h-88 "
              width={300} // Added width
              height={352} // Added height
            />
            <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
              MSME
            </div>
          </div>
         

          {/* Card 2 */}
          <div className=" rounded-md">
            <Image
              src="/images/msmeimage.png"
              alt="MSME"
              className="w-100 h-88 mx-auto"
              width={300} // Added width
              height={352} // Added height
            />
            <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
              MSME
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-md">
            <Image
              src="/images/msmeimage.png"
              alt="MSME"
              className="w-100 h-88 mx-auto"
              width={300} // Added width
              height={352} // Added height
            />
            <div className="bg-white text-black text-center py-2 mt-[-4px] rounded-b-md">
              MSME
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div
        className="py-10 px-8 md:px-40 lg:px-40 mb-16 text-white"
        style={{ backgroundColor: "#8C52FF" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {/* Card 1 */}
          <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
            <div className="flex justify-center"></div>
            <h3 className="text-4xl font-bold text-black">299</h3>
            <p className="text-gray-700 mt-2 text-[16px]">
              Success in getting happy customer
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
            <div className="flex justify-center"></div>
            <h3 className="text-4xl font-bold text-black">25</h3>
            <p className="text-gray-700 mt-2 text-[16px]">
              Thousands of successful business{" "}
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
            <div className="flex justify-center"></div>
            <h3 className="text-4xl font-bold text-black">120</h3>
            <p className="text-gray-700 mt-2 text-[16px]">
              Total clients who love byteUprise
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-8 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-gray-800">
            <div className="flex justify-center"></div>
            <h3 className="text-4xl font-bold text-black">5</h3>
            <p className="text-gray-700 mt-2 text-[16px]">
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
