"use client"
import React from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
import { useState,MouseEvent } from 'react'
import Startapplicationbutton from '@/components/Buttons/Startapplicationbutton'
import Submitapplicationbutton from '@/components/Buttons/Submitapplicationbutton'
const workProcess=[
    {
        title:'mobile app redesign',
        description:'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img:'/samplework1.png'
    },
    {
        title:'E-commerce Website',
        description:'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img:'/samplework2.png'
    },
    {
        title:'Analytics Dashboard',
        description:'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img:'/samplework3.png'
    }
]
const joinProcess = [
    {
      number:'1',
      title: "Submit Application",
      description:
        "Fill out online application form with your detatils and portfolio",
    },
    {
      number:'2',
      title: "Intial Review",
      description:
        "Our team will review your application and portfolio",
    },
    {
      number:'3',
      title: "Interview",
      description:
        "Selected candidates will be invited for virtual interview",
    },
    {
        number:'4',
        title: "Final Selection",
        description:
          "Successfull candidates will receive offer letter",
      }
  ];
  const programsLearn=[
    {
      title:'UI Design Fundamentals',
      description:'Master the principles of visual design,typography,color theory, and layout composition.',
      logo:'/UI1.png'
    },
    {
      title:'UI Design Fundamentals',
      description:'Master the principles of visual design,typography,color theory, and layout composition.',
      logo:'/programLearn2.png'
    },
    {
      title:'UI Design Fundamentals',
      description:'Master the principles of visual design,typography,color theory, and layout composition.',
      logo:'/IDP10.png'
    }
  ]

const UiUxDesign = () => {
   const [glowStyle, setGlowStyle] = useState({});
  
    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      setGlowStyle({
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 60%)`,
        transition: 'background 0.1s ease-out',
        transform: 'scale(1.0)',
      });
    };
  return (
    <div className='bg-black text-white'>
        <Header/>
        <section className='px-4 md:px-12  grid drid-cols-1 md:grid-cols-2 '>
          <div className=' mt-20 flex flex-col gap-8'>
            <h1 className='text-white font-bold text-6xl'>Launch Your Career in <span className='text-[#8C52FF]'>UIUX Design</span></h1>
            <p className='text-white text-2xl'>Join our internship program and work on realprojects with experienced designers.Learn modern tools and methodologies while building your portfilio.</p>
            <Startapplicationbutton/>
          </div>
          <div className='p-4'>
         <Image src={'/uiuxlogo.gif'} alt='logo' width={810} height={698}></Image>
        </div> 
        </section>
        <section className="max-w-7xl mx-auto my-24 text-center mb-12 px-2">
        <div
          className="bg-black rounded-3xl p-8 md:p-12"
          style={{
            ...glowStyle,
            border: '1px solid #8c52FF',
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
        >
          <p className='text-[#8c52FF] text-xl text-center mb-4'>Program details</p>
          <h1 className='text-white text-center text-4xl font-bold mb-16' >What You'll Learn</h1>
          <div className="grid grid grid-cols-1 md:grid-cols-3 gap-8">
           {
            programsLearn.map((item,index)=>(
              <div key={index} className='flex flex-col items-center gap-4 md:p-12'>
                <Image src={item.logo} alt='learn' width={100} height={100} className='p-4 bg-[#8c52FF] rounded-2xl'></Image>
                <h1 className='text-white font-SemiBold text-2xl'>{item.title}</h1>
                <p className='text-lg'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        <section className="p-8 md:p-16">
        <div className="flex flex-col items-center gap-2">
        <p className='text-center text-[#8C52FF] text-2xl mb-4'>Projects</p>
          <h1 className="text-white text-4xl  font-bold mb-16">
            Sample Work
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {workProcess.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8  border-2 rounded-b-2xl border-gray-600  bg-gradient-to-tl from-gray-700 via-black to-black transition-all duration-300 ease-in-out"
            >
              <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="realative z-10 ">
                <Image src={item.img} alt='work' width={470} height={50}></Image>
                <div className='p-6'>
                <h1 className="text-white-400  text-[24px] font-bold mb-4">
                  {item.title}
                </h1>
                <p className="text-white-300 mb-8">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
        <section className="p-8 md:p-16">
        <div className="flex flex-col items-center gap-2">
        <p className='text-center text-[#8C52FF] text-2xl mb-4'>Application Process</p>
          <h1 className="text-white text-4xl  font-bold mb-16">
            How to Join Us
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {joinProcess.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8 p-4 md:p-8 border-2 rounded-2xl border-[#8C52FF]  bg-gradient-to-tl from-gray-700 via-black to-black transition-all duration-300 ease-in-out"
            >
              <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="realative z-10 flex flex-col items-center ">
                <h1 className="text-white-400 text-center text-3xl font-bold px-4 py-2 bg-[#8C52FF] rounded-full">{item.number}</h1>
                <h1 className="text-white-400  text-xl  mt-4">
                  {item.title}
                </h1>
                <p className="text-white-300 text-center mt-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
        <section>
            <p className='text-center text-[#8C52FF] text-2xl mb-4'>Testimonals</p>
            <h1 className='text-white text-center text-4xl font-bold mb-16'>What Our Interns Say</h1>
            <Interns/>
        </section>
        <section className='px-4 md:px-24 mt-20'>
          <h1 className='text-white text-4xl text-center font-bold mb-4'>Apply Now</h1>
          <h3 className='text-white text-xl text-center mb-16'>Ready to start your journey?Fill out the form below to apply for UIUX design internship program</h3>
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="fname">
                {" "}
                Full Name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full h-[75px] p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="email">
                Email 
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full h-[75px] p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="portfolio">
                Portfolio URL
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full h-[75px]  p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="help">
               Why are you intrested in this internship
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full h-[200px] p-2"
              ></input>
            </div>
            <Submitapplicationbutton/>
          </div>
        </section>
        <EmpowerCoders/>
        <Footer/>
    </div>
  )
}

export default UiUxDesign
