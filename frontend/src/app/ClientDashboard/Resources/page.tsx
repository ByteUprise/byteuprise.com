"use client"
import React from 'react'
import Head from '../Head'
import Webinar from '@/app/UserDashboard/ResourceAndLearning/Webinar'
import Card from '@/app/UserDashboard/ResourceAndLearning/Card'
import { FaDownload } from 'react-icons/fa'
import { MouseEvent } from "react";
const Resources = () => {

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
        <Head/>
        <section>
            <div className='mx-[80px] flex flex-col md:flex-row justify-between mb-8'>
                <h1 className=' text-[32px] text-center md:text-left' >Client Resources</h1>
                <div className='flex flex-col md:flex-row items-center gap-2'>
                    <div className="main inline-block">
                        <button
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-8 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white">
                            <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                                    
                            <FaDownload className="inline-block mb-2 mr-1" /> Download Resources
                                
                        </button>
                    </div>
                    <button className='bg-[#8C52FF] px-6 h-[45px] rounded-full'>View Webinars</button>
                    <input type='text' placeholder='search resources...' className='bg-[#374151] text-white px-4 h-[45px]'></input>
                    <button className='bg-[#374151] px-4 h-[45px]'>All Types</button>
                </div>
                
            </div>
            <Card/>
        </section>
        <Webinar/>
    </div>
  )
}

export default Resources