"use client";
import React from "react";
import { MouseEvent } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import BrowseCourses from "@/components/Buttons/BrowseCourses";
import Card from "@/app/UserDashboard/Internships/Card";
import Learning from "./Learning";
import Library from "@/app/UserDashboard/ResourceAndLearning/Library";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";

const Domain: React.FC = () => {
  const roadmaps = [
    {
      title: "Web Development",
      description:
        "Master frontend and backend technologies, from HTML/CSS to advanced frameworks and server architecture.",
      modules: "7 modules",
      image: "/RoadFrame1.png",
    },
    {
      title: "Data Science",
      description:
        "Learn data analysis, visualization, and statistical modeling using Python and industry-standard tools.",
      modules: "15 modules",
      image: "/RoadFrame2.png",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Explore machine learning, deep learning, and neural networks with hands-on projects.",
      modules: "20 modules",
      image: "/RoadFrame3.png",
    },
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
    ripple.style.left = "10%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <main className="bg-black text-white min-h-screen ">
      {/* Hero Section */}

      <Header />

      <div className="relative">
      <Image src={'/ResourcesBg.png'} alt="" width={1300} height={700} className=" w-full h-[500px] md:h-[700px] py-24"></Image>
      <div className="relative top-[-160px] md:top-[-200px]">
        <button className=" text-lg dm-sans px-5 py-1 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-[#8C52FF] transition-all duration-300 md:ml-[150px] ml-[20px] lg:ml-[20rem]">
          Get Started
        </button>
        <BrowseCourses />
      </div>
      </div>
      <section>
        <div className=" bg-black text-white px-2 md:mt-24 ">
          <h1 className="md:text-[60px] text-[32px] font-bold text-center">
            Internship Programs
          </h1>
          <p className="text-center text-[16px] md:text-[24px] text-gray-400  mt-[20px] mb-8">
            Discover opportunities to gain hands-on experience and kickstart
            your career with<br></br> our industry-leading internship programs.
          </p>

          <Card />
        </div>
      </section>

      <section>
        <div className="min-h-screen bg-black text-white px-4 md:px-16 py-12">
          <h1 className="md:text-[60px] text-[32px] font-bold text-center">Roadmaps</h1>
          <p className="text-center text-[16px] md:text-[24px]  mt-2 mb-8">
            Comprehensive guides that map out the learning path for various
            fields, such as web development,<br></br> data science, and AI,
            helping users navigate their career paths effectively.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            {roadmaps.map((item, index) => (
              <div
                key={index}
                className="h-[400px] bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] w-full lg:w-[350px] relative"
              >
                <div>
                  <Image
                    alt='image'
                    src={item.image}
                    height={200}
                    width={200}
                    className="h-[200px] w-full"
                  />
                </div>
                <div>
                  <p className="pl-5 pt-5 font-bold text-[20px]">
                    {item.title}
                  </p>
                  <p className="pl-5 pt-5 text-[14px]">{item.description}</p>
                </div>
                <div className="absolute bottom-4 w-full px-5">
                  <div className="flex justify-between items-center w-full">
                    <div>
                      <p className="text-[12px]">{item.modules}</p>
                    </div>

                    <div>
                      <button
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px]"
                      >
                        <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                        View Path{" "}
                        <FaArrowRightLong className="inline-block pl-1 text-[#8C52FF] group-hover:text-white transition-colors duration-200" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <Learning />
      </section>

      <Library />

      <Footer />
    </main>
  );
};

export default Domain;
