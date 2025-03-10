
import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

const AboutByteUprise: React.FC = () => {
  return (
    <div className="bg-black text-white">
      <Header />

      {/* Header Section */}
      <div className="text-center py-16">
        <h1 className="lg:text-[60px] font-bold text-[32px] mt-20">
          About ByteUprise
        </h1>
      </div>

      {/* About Section */}
      <div className="px-8 md:px-16 lg:px-20 py-10 flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Left: Image Collage */}
        <div className="flex flex-wrap justify-center gap-4 w-full lg:w-1/2">
          <Image
            src="/images/aboutusimg1.jpg"
            alt="Image 1"
            className="w-32 h-48 rounded-lg"
            width={128}
            height={192}
          />
          <Image
            src="/images/aboutusimg2.gif"
            alt="Image 2"
            className="w-40 h-40 rounded-lg"
            width={160}
            height={160}
          />
          <Image
            src="/images/aboutusimg3.gif"
            alt="Image 3"
            className="w-28 h-28 rounded-lg"
            width={112}
            height={112}
          />
          <Image
            src="/images/aboutusimg4.gif"
            alt="Image 4"
            className="w-60 h-32 rounded-lg"
            width={240}
            height={128}
          />
          <Image
            src="/images/aboutusimg5.gif"
            alt="Image 5"
            className="w-64 h-40 rounded-lg"
            width={256}
            height={160}
          />
        </div>

<<<<<<< HEAD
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
=======
        {/* Right: Text Content */}
        <div className="lg:w-1/2 text-center md:text-left">
          <h2 className="lg:text-[40px] text-[24px] font-bold">
            Welcome to ByteUprise where innovation fuels Aspiration!
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Welcome to ByteUprise, your ultimate destination for innovative tech
            education. We integrate cutting-edge e-learning with practical
            internships, bridging the gap between knowledge and real-world
            experience.
          </p>
          <p className="mt-4 mb-6 text-gray-300 leading-relaxed">
            Our platform is a global community where learners collaborate and
            innovate. With real-world internships, we prepare students for
            professional success.
>>>>>>> b2db1446083dba7c7d7913fb284503f87b4de59b
          </p>
          <ReadMoreButton />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 py-16 px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Text Section */}
          <div>
            <h2 className="lg:text-[40px] text-[24px] font-medium text-white">
              Empowering Growth, Igniting Innovation
            </h2>
            <p className="mt-6 text-gray-300">
              At ByteUprise, we provide accessible, engaging, and transformative
              learning experiences that prepare individuals for success.
            </p>
            <h5 className="mt-8 font-semibold text-white text-[24px]">
              Why ByteUprise?
            </h5>
            <ul className="mt-4 space-y-2 text-gray-300">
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

          {/* Right: Robot Image */}
          <div className="flex justify-center">
            <Image
              src="/images/aboutusrobot.gif"
              alt="ByteUprise Innovation"
              className="w-[450px] h-[350px] rounded-lg shadow-lg"
              width={450}
              height={350}
            />
          </div>
        </div>
      </div>

      {/* Certification Section */}
      <div className="py-20 px-8 md:px-16 text-center">
        <h2 className="lg:text-[50px] font-bold text-[32px]">
          ByteUprise Certification
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {[1, 2, 3].map((_, index) => (
            <div key={index} className="rounded-md">
              <Image
                src="/images/msmeimage.png"
                alt="MSME"
                className="w-full h-auto"
                width={300}
                height={352}
              />
              <div className="bg-white text-black text-center py-2">MSME</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-10 px-8 md:px-32 lg:px-40 bg-purple-600 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { count: "299", text: "Success in getting happy customer" },
            { count: "25", text: "Thousands of successful business" },
            { count: "120", text: "Total clients who love ByteUprise" },
            { count: "5", text: "Stars reviews given by satisfied clients" },
          ].map((item, index) => (
            <div
              key={index}
              className="p-8 bg-white text-black rounded-lg shadow-md text-center"
            >
              <h3 className="text-4xl font-bold">{item.count}</h3>
              <p className="text-gray-700 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutByteUprise;
