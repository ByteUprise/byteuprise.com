"use client";
import React from 'react'
import Link from 'next/link'
import { GoChevronDown,GoChevronRight} from "react-icons/go";
import {navSections} from './Navbar5'
import { useState } from 'react';
  
const Navbar5Mobile = () => {
   const [rotations, setRotations] = useState([false, false, false]);
  
    // Function to handle rotation toggle for an item
    const handleClick = (index:number) => {
      const newRotations = [...rotations];
      newRotations[index] = !newRotations[index]; // Toggle the rotation for the clicked item
      setRotations(newRotations);
    };
  return (
     <nav className="flex flex-col space-y-4 mt-10 text-lg">
      <Link href='/Careers' className='text-white text-2xl flex items-center gap-4'>Careers <GoChevronRight className='bg-[#8C52FF]'/></Link>
            {
                navSections.map((item5,index5)=>(
                  <details className="group" key={index5}>
                  <summary className="list-none flex flex-row items-center justify-between mb-4" onClick={()=>handleClick(index5)}>
                  {item5.title} <GoChevronDown className={`${rotations[index5]? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='' className='text-[#8C52FF] text-xl'>{item5.title}</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        item5.items.map((subItem5,subindex5)=>(
                          <Link href={subItem5.link} key={subindex5}>{subItem5.label}</Link>
                          
                        )) }
                    </ul>
                  </div>
                </details>
                ))
              }
            </nav>
  )
}

export default Navbar5Mobile