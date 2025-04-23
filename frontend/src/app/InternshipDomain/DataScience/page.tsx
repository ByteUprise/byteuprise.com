"use client"
import React, { useState, MouseEvent } from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
import Startapplicationbutton from '@/components/Buttons/Startapplicationbutton'
import { SiDatabricks } from "react-icons/si"
import ApplyProcess from '@/app/internshipplans/ApplicationProcess'
import ApplyNow from '@/components/internshipDomain/ApplyNow'

const workProcess = [
  {
    title: 'Data Acquisition',
    description: 'Gathering relevant data and formatting or visualizing data for analysis',
    img: '/dataAcq.jpg'
  },
  {
    title: 'Cleaning and Preprocessing',
    description: 'Clean and preprocess data to ensure it’s ready for analysis and modeling.',
    img: '/datacleaning.png'
  },
  {
    title: 'Exploratory Data Analysis',
    description: 'Understand the patterns and insights in the data before building models.',
    img: '/dataanalysis.png'
  }
]

const programsLearn = [
  {
    title: 'Data Science Foundations',
    description: 'Grasp the fundamental concepts and principles that underpin the field of data science.',
    logo: <SiDatabricks className="text-4xl" />,
  },
  {
    title: 'Programming Languages',
    description: 'Acquire proficiency in programming languages such as Python and R, essential for data manipulation and analysis.',
    logo: <SiDatabricks className="text-4xl" />,
  },
  {
    title: 'Data Wrangling and Cleaning',
    description: 'Learn techniques to preprocess and clean raw data, ensuring accuracy and reliability in your analyses.',
    logo: <SiDatabricks className="text-4xl" />,
  }
]

const DataScience: React.FC = () => {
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

      {/* Hero Section */}
      <section className='px-[20px] md:px-[105px] grid grid-cols-1 md:grid-cols-2'>
        <div className='mt-36 flex flex-col gap-8'>
          <h1 className='text-white font-bold text-center md:text-left lg:text-[70px] md:text-[60px] text-[40px]'>
            Launch Your Career in <span className='text-[#8C52FF]'>Data Science</span>
          </h1>
          <p className='text-white text-justify md:text-left lg:text-[24px] text-[16px] md:text-2xl'>
            Join our Data Science Internship Program and work on real projects with experienced data scientists. Learn modern tools and methodologies while building your portfolio.
          </p>
          <Startapplicationbutton />
        </div>
        <div className='mx-auto mt-[16px] md:mt-36'>
          <Image src={'/dataScience.png'} alt='Data Science' width={600} height={500} className='rounded-[50px]' />
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="max-w-7xl mx-auto my-24 text-center mb-12 px-[20px] md:px-[72px]">
        <div
          className="bg-black rounded-[50px] p-8 md:p-12"
          style={{ ...glowStyle, border: '1px solid #8c52FF' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
        >
          <p className='text-[#8c52FF] text-[16px] md:text-xl text-center mb-4'>Program details</p>
          <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What You&apos;ll Learn</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programsLearn.map((item, index) => (
              <div key={index} className='flex flex-col items-center gap-4 md:p-12 text-center'>
                <div className='p-8 bg-[#8c52FF] w-[100px] h-[100px] rounded-full flex items-center justify-center'>{item.logo}</div>
                <h1 className='text-white font-semibold text-[20px]'>{item.title}</h1>
                <p className='text-[16px]'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Work Section */}
      <section className="px-[20px] md:px-[105px] py-8 md:py-16">
        <div className="flex flex-col items-center gap-2">
          <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Projects</p>
          <h1 className="text-white text-[32px] md:text-4xl font-bold mb-16">Sample Work</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {workProcess.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center border-2 border-gray-600 rounded-2xl overflow-hidden bg-gradient-to-br from-black via-black to-[#8357DA] transition-all duration-300 hover:bg-[length:100%]"
            >
              <Image src={item.img} alt='work' width={470} height={250} className="object-cover w-full h-[250px]" />
              <div className='p-6'>
                <h1 className="text-white text-[24px] font-bold mb-4">{item.title}</h1>
                <p className="text-white text-[16px]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Process */}
      <ApplyProcess />

      {/* Testimonials */}
      <section className='mt-20'>
        <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Testimonials</p>
        <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What Our Interns Say</h1>
        <Interns />
      </section>

      {/* Apply Now */}
      <section className='px-[20px] md:px-[105px] mt-20'>
        <h1 className='text-white lg:text-[60px] md:text-[50px] text-[32px] text-center font-bold mb-4'>Apply Now</h1>
        <h3 className='text-white text-[20px] md:text-xl text-center mb-16'>
          Ready to start your journey? Fill out the form below to apply for the Data Science internship program
        </h3>
        <ApplyNow />
      </section>

      <EmpowerCoders />
      <Footer />
    </div>
  )
}

export default DataScience
