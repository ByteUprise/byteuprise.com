"use client"
import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import ExplorePackagesbutton from '@/components/Buttons/ExplorePackagesButton'
import Interns from '@/components/Interns'
import Footer from '@/components/footer'
import ApplyProcess from './ApplicationProcess'
import { Users, Briefcase, Network, GraduationCap } from "lucide-react";
import GetStartedbutton from '@/components/Buttons/getStartedbutton'
import { useState, MouseEvent } from "react";
import { GoCheck } from 'react-icons/go'

const programs = [
  {
    name: "Essential Plan",
    description: "Perfect for beginners looking to start their journey",
    price: 199,
    duration: "1 Month Duration",
    features: ["Basic HTML, CSS, JavaScript", "Weekly Mentorship Sessions", "2 Real Projects","mentorship"],
   
  },
  {
    name: "Basic Plan",
    description: "Build a strong foundation in web development",
    price: 299,
    duration: "2 Month Duration",
    features: ["Advanced Frontend Development", "React.js Framework", "5 Real Projects", "1-on-1 Mentorship"],
  },
  {
    name: "Web Development Plan",
    description: "Comprehensive learning with hands-on experience",
    price: 399,
    duration: "3 Month Duration",
    features: ["Full Stack Development", "Node.js & Database", "10 Real Projects", "Job Placement Support"],
  },
  {
    name: "Mastery Plan",
    description: "Complete full-stack development",
    price: 999,
    duration: "6 Month Duration",
    features: ["Basic HTML, CSS, JavaScript", "Weekly Mentorship Sessions", "2 Real Projects","Job Placement support" ],
  },
];

const benefits = [
  {
    icon: <GraduationCap className="h-16 w-16  text-white relative left-[-30px] top-[-30px]" />,
    title: "Professional Development",
    description: "Enhance your skills through structured learning and hands-on experience",
  },
  {
    icon: <Users className="h-16 w-16  text-white relative left-[-30px] top-[-30px]" />,
    title: "Mentorship",
    description: "Get guidance from industry experts who are committed to your success",
  },
  {
    icon: <Briefcase className="h-16 w-16 text-white relative left-[-30px] top-[-30px]" />,
    title: "Real Projects",
    description: "Work on actual projects that add value to your portfolio",
  },
  {
    icon: <Network className="h-16 w-16 text-white relative left-[-30px] top-[-30px] " />,
    title: "Networking",
    description: "Connect with professionals and build valuable relationships",
  },
];
const InternshipPackages = () => {
  const [glowStyle, setGlowStyle] = useState({});
  
    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      setGlowStyle({
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 40%)`,
        transition: "background 0.1s ease-out",
        transform: "scale(1.02)",
      });
    };
  return (
    <div className='bg-black text-white min-h-screen'> 
    <Header/>
    <section className='px-[20px] md:px-[105px]  grid drid-cols-1 md:grid-cols-2'>
          <div className=' mt-16 md:mt-32 flex flex-col gap-8'>
            <h1 className='text-white font-bold text-center md:text-left text-[40px] md:text-6xl'>Launch Your Career with Professional Internship Experience</h1>
            <p className='text-white text-[16px] text-center md:text-left md:text-[27px]'>Gain real-world experience, develop professional skills, and build your network with our comprehensive internship packages.</p>
            <ExplorePackagesbutton/>
          </div>
          <div className='p-4 mt-24'>
       <Image
                   src="/images/desktop.gif"
                   alt="Tech workspace"
                   width={1024}
                   height={500}
                   className="rounded-lg w-full h-80 md:h-[500px] object-cover"
                 />
        </div> 
        </section>
     <section className='mt-24 px-[20px] md:px-[105px]'>
      <h1 className='text-4xl text-white font-bold text-center mb-2'>Internship Programs</h1>
      <p className='text-center text-xl mb-16'>Choose the perfect plan for your learning journey</p>
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[9.45px] mx-auto">
        {programs.map((program, index) => (
          <div key={index} className="border-[1.42px] border-[#313131] rounded-[23.62px] md:w-[308.77px]   shadow-sm p-6 md:p-4  bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out transition-transform  hover:-translate-y-2 hover:shadow-lg">
            <div className="flex flex-col gap-4">
              <p className="text-white font-bold text-md">{program.name}</p>
              <p className='text-white text-[16px]'>{program.description}</p>
              <p className="text-white text-xl font-bold">${program.price}<span className="month">/month</span></p>
              <button className="py-2 w-1/2 bg-[#8357DA] rounded-xl">{program.duration}</button>
              {program.features.map((feature, i) => (
                <p key={i} className=" flex gap-[2px]">
                   <GoCheck className='text-[#8C52FF]'/>{feature}
                </p>
              ))}
              <GetStartedbutton/>
            </div>
          </div>
        ))}
      </div>
      </section>
        <div className="min-h-screen px-[20px] md:px-[105px] flex items-center justify-center mt-20 ">
        <div className=" relative rounded-[50px] border border-purple-500 p-8  max-w-6xl  w-full" style={{
          ...glowStyle,
          border: "1px solid #8c52FF",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlowStyle({ transform: "scale(1)" })}>
          <h2 className="text-center text-[32px] font-bold text-white mb-8 relative md:top-[300px]">Program Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col items-center text-center relative ">
                <div className="h-10 w-10 bg-[#8357DA] rounded-2xl p-12  mb-4 relative">{benefit.icon}</div>
                <h3 className="text-white font-semibold text-lg mt-4">{benefit.title}</h3>
                <p className="text-gray-400 text-[16px] mt-2">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
        <ApplyProcess/>
        <section className='mb-20 mt-20'>
            <h1 className='text-[32px] md:text-5xl text-center font-bold mb-16'>Success Stories</h1>
            <Interns/>
        </section>
       
        <Footer/>
    </div>
  )
}

export default InternshipPackages