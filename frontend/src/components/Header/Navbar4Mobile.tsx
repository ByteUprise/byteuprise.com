"use client";
import React from 'react'
import Link from 'next/link'
import { GoChevronDown,GoChevronRight} from "react-icons/go";
import { aboutUsItems,teamItems } from './Navbar4';
import { useState } from 'react';

const Navbar4Mobile = () => {
  const [rotations1, setRotations1] = useState<boolean>(false);
  const [rotations2, setRotations2] = useState<boolean>(false);
 
  
  const handleClick1 = ( ) => {
    setRotations1(!rotations1);
  };
const handleClick2 = ( ) => {
  setRotations2(!rotations2);
  };
  return (
    <nav className="flex flex-col space-y-4 mt-10 text-lg">
            <Link href='/WhoWeAre' className='text-white text-2xl flex items-center gap-4'>Who We Are <GoChevronRight className='bg-[#8C52FF]'/></Link>
                  <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick1()}>
                      About Us       <GoChevronDown className={`${rotations1? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/WhoWeAre/aboutByteUprise' className='text-[#8C52FF] text-xl'>ABOUT US</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        aboutUsItems.map((subItem4,subindex4)=>(
                          <Link href={subItem4.link} key={subindex4}>{subItem4.label}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
                  <details className="group" >
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick2()}>
                  Team <GoChevronDown className={`${rotations2? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/WhoWeAre/Team' className='text-[#8C52FF] text-xl'>Team</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        teamItems.map((subItem4,subindex4)=>(
                          <Link href={subItem4.link} key={subindex4}>{subItem4.label}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
            </nav>
  )
}

export default Navbar4Mobile