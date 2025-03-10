"use client"
import Header from '@/components/Header/Header'
import { span } from 'framer-motion/client';
import React from 'react'
import { MouseEvent } from 'react';
const steps=[
    {
        step:'Introduction to Digital Marketing & its Importance'
    },
    {
        step:'Social Media Marketing Strategies (Facebook, Instagram, LinkedIn, etc.)'
    }, {
        step:'Search Engine Optimization (SEO) basics & best Practices'
    },
    {
        step:'Pay-Per-Click (PPC) Advertising & Google ads'
    },
    {
        step:'Emails Marketing & Lead Generation techniques'
    },
    {
        step:'Content Marketing & Branding Strategies'
    },
    {
        step:'Analytics & Performance Tracking'
    }

]
const WebinarRegistration = () => {
     const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
            const button = e.currentTarget;
            const ripple = button.querySelector('.ripple') as HTMLElement;
            
            // Center the ripple effect on the button
            ripple.style.left = '10%';
            ripple.style.top = '20%';
            ripple.classList.add('animate-ripple');
          };
        
          const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
            const button = e.currentTarget;
            const ripple = button.querySelector('.ripple') as HTMLElement;
            ripple.classList.remove('animate-ripple');
          };
  return (
    <div className='bg-black text-white'>
       <Header/>
       <section className='grid grid-cols-1 md:grid-cols-2 gap-24 mx-[20px] md:mx-[105px]'>
        <div className='mr-8'>
            <p className='text-[#8C52FF] text-[32px] font-bold mt-32'>Webinar + live Q&A</p>
            <p className='text-white text-[40px] mb-8'>How to start a successful Digital Marketing practice</p>
            <div>
                {
                    steps.map((item,index)=>(
                        <li key={index} className='text-white mb-2'>{item.step}</li>
                    ))
                }
            </div>
            <p className='mt-8'>In this live conversation and Q&A, you&apos;ll learn the steps and tools you need to build a sustainable private practice, hear first-hand from providers who&apos;ve done it too and walk away feeling inspired and empowered to start a practice that fuels your passion without burning out.</p>
        </div>
        <div className='bg-white flex flex-col rounded-3xl mt-24 p-6 gap-4 md:ml-8'>
           <h1 className='text-black font-bold text-center text-[30px] mb-6'>Enter your details to save your spot</h1>
            <div className='flex flex-col'>
                <label className='text-gray-700 mb-2'>First Name*</label>
                <input type='text' className='border-2 border-gray-400'></input>
            </div>
            <div className='flex flex-col'>
                <label className='text-gray-700 mb-2'>Last Name*</label>
                <input type='text' className='border-2 border-gray-400'></input>
            </div>
            <div className='flex flex-col'>
                <label className='text-gray-700 mb-2'>Email Address</label>
                <input type='text' className='border-2 border-gray-400'></input>
            </div>
            <div className='flex flex-col'>
                <label className='text-gray-700 mb-2'>Phone Number*</label>
                <input type='text' className='border-2 border-gray-400'></input>
            </div>
            <div className='flex flex-col'>
                <label className='text-gray-700 mb-2'>What State Do you practice in?</label>
                <input type='text' className='border-2 border-gray-400'></input>
            </div>
            <div className="main inline-block mt-[20px] ">
                <a href='/OurInsights/SuccessStories/Success'>
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group text-[#8C52FF] font-bold text-xs md:text-xl relative w-full inline-block border-[1px] border-gray-600 hover:bg-[#8C52FF] hover:text-[white] hover:border-[#8C52FF] px-8 py-2  rounded-full  transition-all duration-300 overflow-hidden"
      >
        <span className="ripple absolute w-[100%] h-full bg-[#A3A3A3] opacity-[50%] rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
        Register Now
      </button>
      </a>
    </div>   
        </div>
       </section>
       <section className='px-[20px] md:px-[105px] pb-24 mt-24'> 
        <p className='text-[#8C52FF] text-[32px] font-bold'>JOIN US LIVE</p>
        <p className='text-white font-bold text-[32px] mb-12'>March 12 At 1 PM / 3 PM</p>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
            <p className='flex flex-col text-white text-center font-bold text-[50px] p-6 border-2 border-white'><span className='text-center text-[#8C52FF] text-[80px]'>12</span> Days</p>
            <p className='flex flex-col text-white text-center font-bold text-[50px] p-6 border-2 border-white'><span className='text-center text-[#8C52FF] text-[80px]'>20</span> Hours</p>
            <p className='flex flex-col text-white text-center font-bold text-[50px] p-6 border-2 border-white'><span className='text-center text-[#8C52FF] text-[80px]'>10</span> Minutes</p>
            <p className='flex flex-col text-white text-center font-bold text-[50px] p-6 border-2 border-white'><span className='text-center text-[#8C52FF] text-[80px]'>11</span> Seconds</p>
        </div>
        <p className='mt-8'><span className='text-[#8C52FF]'>Can&apos;t attend live?</span> No worries! still register and we&apos;ll send you the recording after the event.</p>
       </section>
    </div> 
  )
}

export default WebinarRegistration