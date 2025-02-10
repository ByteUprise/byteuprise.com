"use client";
import React from 'react'
import Link from 'next/link'
import { GoChevronDown} from "react-icons/go";
import { blogPosts,resources,successStories } from './Navbar3';
import { useState } from 'react';
const Navbar3Mobile = () => {
  const [rotations1, setRotations1] = useState<boolean>(false);
    const [rotations2, setRotations2] = useState<boolean>(false);
    const [rotations3, setRotations3] = useState<boolean>(false);
   
    
    const handleClick1 = ( ) => {
      setRotations1(!rotations1);
    };
  const handleClick2 = ( ) => {
    setRotations2(!rotations2);
    };
  const handleClick3 = ( ) => {
    setRotations3(!rotations3);
    };
  return (
    <nav className="flex flex-col space-y-4 mt-10 text-lg">
            
                  <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick1()}>
                  Blog <GoChevronDown className={`${rotations1? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/OurInsights/Blog' className='text-[#8C52FF] text-xl'>BLOG</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        blogPosts.map((subItem3,subindex3)=>(
                          <Link href={subItem3.link} key={subindex3}>{subItem3.title}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
                <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick2()}>
                  Resources <GoChevronDown className={`${rotations2? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/OurInsights/Resources' className='text-[#8C52FF] text-xl'>Resources</Link>
                    <ul className="flex flex-col gap-4 px-4">
                      {
                        resources.map((subItem3,subindex3)=>(
                          <Link href={subItem3.link} key={subindex3}>{subItem3.title}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
                <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick3()}>
                  Success Stories <GoChevronDown className={`${rotations3? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/OurInsights/SuccessStories' className='text-[#8C52FF] text-xl'>Success Stories</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        successStories.map((subItem3,subindex3)=>(
                          <Link href={subItem3.link} key={subindex3}>{subItem3.text}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
                
            </nav>
  )
}

export default Navbar3Mobile