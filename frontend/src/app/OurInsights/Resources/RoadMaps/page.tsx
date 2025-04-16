"use client"
import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import { MouseEvent } from "react";
import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import Image from 'next/image';
const RoadMaps = () => {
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
    <div className='bg-black text-white'>
        <Header/>
        <section>
                <div className="min-h-screen bg-black text-white px-2 md:px-16 py-24">
                  <h1 className=" lg:text-[70px] md:text-[60px] text-[40px] font-bold text-center">Roadmaps</h1>
                  <p className="text-center 
lg:text-[24px] md:text-[24px] text-[16px]   mt-2 mb-8">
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
                                onMouseEnter = {handleMouseEnter} onMouseLeave = {handleMouseLeave}
                                className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white text-[12px] text-[16px] font-semibold leading-[24px]"
                              >
                                <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300 "></span>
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
        
        <Footer/>
    </div>
  )
}

export default RoadMaps