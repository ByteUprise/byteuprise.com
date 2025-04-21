"use client"
import React, { useState, MouseEvent } from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
import Startapplicationbutton from '@/components/Buttons/Startapplicationbutton'
import { SiPython } from "react-icons/si";
import JoinProcess from '@/components/internshipDomain/JoinProcess'
import ApplyNow from '@/components/internshipDomain/ApplyNow'

const workProcess = [
  {
    title: 'To-Do-List Application',
    description: 'Creating simple app to manage task with features like adding, editing and build application using flask framework',
    img: '/To-Do-List.png'
  },
  {
    title: 'Chatbot',
    description: 'Build an interactive chatbot using Python libraries and deploy it to assist users in real-time conversation.',
    img: '/chatbot.jpg'
  },
  {
    title: 'Weather App',
    description: 'Develop a weather forecast app using APIs to fetch real-time data and display it attractively using Flask.',
    img: '/weatherApp.png'
  }
]

const programsLearn = [
  {
    title: 'Python Programming Fundamentals',
    description: 'Master the principles of Object oriented programming and essential for building maintainable softwares',
    logo: <SiPython className="text-4xl" />,
  },
  {
    title: 'Data Structures & Algorithms',
    description: 'Learn to solve real-world problems efficiently by understanding how data is structured and manipulated.',
    logo: <SiPython className="text-4xl" />
  },
  {
    title: 'Web Development with Flask',
    description: 'Get hands-on with the Flask micro-framework and learn to develop dynamic web applications with Python.',
    logo: <SiPython className="text-4xl" />
  }
]

const Python: React.FC = () => {
  const [glowStyle, setGlowStyle] = useState({});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setGlowStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 40%)`,
      transition: 'background 0.1s ease-out',
      transform: 'scale(1.0)',
    });
  };

  return (
    <div className='bg-black text-white'>
      <Header />
      <section className='px-[20px] md:px-[105px] grid grid-cols-1 md:grid-cols-2'>
        <div className='mt-20 md:mt-36 flex flex-col gap-8'>
          <h1 className='text-white font-bold lg:text-[70px] md:text-[60px] text-[40px] text-center md:text-left '>
            Launch Your Career in <span className='text-[#8C52FF]'>Python Programming</span>
          </h1>
          <p className='text-white lg:text-[24px] text-[16px] text-justify md:text-left md:text-2xl'>
            Join our Python Programming internship program and work on real projects with experienced professionals. Learn modern tools and methodologies while building your portfolio.
          </p>
          <Startapplicationbutton />
        </div>
        <div className='mx-auto mt-16 md:mt-36'>
          <Image src={'/python1.png'} alt='logo' width={600} height={580} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto my-24 text-center mb-12 px-[20px] md:px-[72px]">
        <div
          className="bg-black rounded-[50px] p-8 md:p-12"
          style={{
            ...glowStyle,
            border: '1px solid #8c52FF',
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
        >
          <p className='text-[#8c52FF] text-[16px] md:text-xl text-center mb-4'>Program details</p>
          <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What You&apos;ll Learn</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programsLearn.map((item, index) => (
              <div key={index} className='flex flex-col items-center gap-4 md:p-12'>
                <div className='p-8 bg-[#8c52FF] w-[100px] h-[100px] rounded-full flex items-center justify-center'>{item.logo}</div>
                <h1 className='text-white font-semibold text-[20px]'>{item.title}</h1>
                <p className='text-[16px]'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[20px] md:px-[105px] py-8 md:py-16">
        <div className="flex flex-col items-center gap-2">
          <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Projects</p>
          <h1 className="text-white text-[32px] md:text-4xl font-bold mb-16">Sample Work</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workProcess.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center border-2 rounded-2xl border-gray-600 bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
            >
              <Image src={item.img} alt='work' width={470} height={250} className="object-cover h-[250px] rounded-t-2xl" />
              <div className='p-6 flex flex-col items-center text-center'>
                <h1 className="text-white text-[24px] mb-4">{item.title}</h1>
                <p className="text-white text-[16px] mb-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <JoinProcess />

      <section>
        <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Testimonals</p>
        <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What Our Interns Say</h1>
        <Interns />
      </section>

      <section className='px-[20px] md:px-[105px] mt-20'>
        <h1 className='text-white lg:text-[60px] md:text-[50px] text-[32px] text-center font-bold mb-4'>Apply Now</h1>
        <h3 className='text-white text-[20px] md:text-xl text-center mb-16'>Ready to start your journey? Fill out the form below to apply for the Python Programming internship program.</h3>
        <ApplyNow />
      </section>

      <EmpowerCoders />
      <Footer />
    </div>
  )
}

export default Python
