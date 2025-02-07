"use client";
import React from 'react'
import Link from 'next/link'
import { GoChevronDown,GoChevronRight} from "react-icons/go";
import { services1,services2,webPackages } from '@/app/Services/Navbar2';
import { useState } from 'react';
const Navbar2Mobile = () => {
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
                
          <Link href='/Service' className='text-white text-2xl flex items-center gap-4'>Home Service <GoChevronRight className='bg-[#8C52FF]'/></Link>
                  <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4"  onClick={()=>handleClick1()}>
                   Website Development Packages <GoChevronDown className={`${rotations1? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/WebDevelopmentPackages' className='text-[#8C52FF] text-xl'>Website Development Package</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        webPackages.map((subItem2,subindex2)=>(
                          <Link href={subItem2.link} key={subindex2}>{subItem2.title}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
                <details className="group">
                  <summary className="list-none flex flex-row items-center justify-between mb-4"  onClick={()=>handleClick2()}>
                   Services <GoChevronDown className={`${rotations2? 'rotate-180' : 'rotate-0'}`}/>
                  </summary>
                  <div>
                  <Link href='/Services' className='text-[#8C52FF] text-xl'>Services</Link>
                    <ul className="flex flex-col gap-4 px-4 mt-2">
                      {
                        services1.map((subItem2,subindex2)=>(
                          <Link href={subItem2.link} key={subindex2}>{subItem2.title}</Link>
                        )) }
                        {
                        services2.map((subItem2,subindex2)=>(
                          <Link href={subItem2.link} key={subindex2}>{subItem2.title}</Link>
                        )) }
                    </ul>
                  </div>
                </details>
        
            </nav>
  )
}

export default Navbar2Mobile