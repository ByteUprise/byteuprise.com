"use client"
import React from 'react'

import Image from 'next/image';
import Header from '@/components/Header/Header';
import { GoChevronDown,GoChevronUp } from 'react-icons/go';
import { useState } from 'react';
export default function SignIn() {
  const [rotate,setRotate]=useState(true)
  const handleClick=()=>{
    setRotate(!rotate)
  }
  return (
    <div className='text-white'>
    <Header/>
    <div className="min-h-screen  bg-black text-white flex justify-center px-[20px]" style={{
      backgroundImage: "url('/images/Property 1=Variant2.png')",
      
    }}>
      <div className="grid grid-cols-1 md:grid-cols-2 mt-20 ">
        {/* Testimonial Cards */}
        <div className=" hidden md:block space-y-4 h-[749px]">
          {['Lana Bernier', 'Mr. Van Hartmann', 'Philip Dechow'].map((name, index) => (
            <div key={index} className="bg-gradient-to-br from-[#8C52FF4A] to-[#8C52FF4A] p-4 rounded-2xl shadow-lg w-[515px] h-[180px]">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-2 overflow-hidden">
                  <Image src="/stud4.jpeg" alt="Avatar" width={40} height={40} />
                </div>
                <div>
                  <h4 className="font-bold">{name}</h4>
                  <p className="text-sm text-gray-300">web developer</p>
                </div>
              </div>
              <p className="text-sm text-gray-200 ml-6 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <p className="text-sm text-gray-400">⭐ ⭐ ⭐ ⭐ ⭐</p>
            </div>
          ))}
        </div>


        <div className="bg-white text-black rounded-r-2xl p-[20px] md:px-[100px] md:pt-[40px] shadow-lg md:w-[620px] h-[550px] md:h-[630px] relative">
                  <h2 className="text-2xl font-bold mb-4">Login Now</h2>
                  <form className="space-y-4">
                    <div>
                    <label htmlFor='email'>Email</label>
                    <input type="email" name='email' className="w-full p-2 border rounded-md" />
                    </div>
                    <div>
                    <label htmlFor='email'>Password</label>
                    <input type="password" name='password' className="w-full p-2 border rounded-md" />
                    </div>
                    <p className='text-[14px]'>Use 8 or more characters with a mix of letters, numbers & symbols</p>
                    <div className="flex items-center mt-[32px]">
                      <input type="checkbox" id="terms" className="mr-2" />
                      <label htmlFor="terms" className="text-sm">By creating an account, I agree to our <a href="#" className="text-blue-500">Terms of Use</a> and <a href="#" className="text-blue-500">Privacy Policy</a>.</label>
                    </div>
                    <p className='text-[16px] mt-[32px] '>New to ByteUprise?<a href='/Signup'><u>Sign Up</u></a></p>
                    <div className='flex flex-col'>
                    <details className='group gap-4 w-[200px] pt-2 md:pt-6'>
                      <summary className='flex items-center justify-between bg-white rounded-2xl shadow-2xl py-2 px-4 list-none' onClick={handleClick}>Login {rotate?<GoChevronDown className='text-xl'/>:<GoChevronUp className='text-xl'/>}</summary>
                      <div className='bg-white rounded-xl px-6 py-2 shadow-2xl mt-1'>
                        <p className='mb-2'>Intern</p>
                        <p>Employee</p>
                      </div>
                    </details>
                    <div className={`${rotate?'md:pt-24 pt-12':'md:pt-6'}`}>
                    <button type="button" className="md:w-full border p-2 rounded-md flex items-center justify-center ">
                      <Image src="/googlelogo.png" alt="Google" width={20} height={20} className="mr-2" />
                      Continue with Google
                    </button>
                    </div>
                    </div>
                  </form>
                </div>
              
      </div>
    </div>
 </div>
  );
}