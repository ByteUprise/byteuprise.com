"use client";
import React from 'react'
import Link from 'next/link'
import { GoChevronDown,GoChevronRight} from "react-icons/go";
import { internshipPackages,internshipDomains,trainingPrograms } from './Navbar1';
import { useState } from 'react';
const Navbar1Mobile = () => {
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
          
          <Link href='/' className='text-white text-2xl flex items-center gap-4'>Home Internship <GoChevronRight className='bg-[#8C52FF]'/></Link>
                 <details className="group" >
                 <summary className="list-none flex flex-row items-center justify-between mb-4"  onClick={()=>handleClick1()}>
                Internship Packages<GoChevronDown className={`${rotations1? 'rotate-180' : 'rotate-0'}`}/>
                 </summary>
                 <div>
                 <Link href='/InternshipPackage' className='text-[#8C52FF] text-xl'>Internship Package</Link>
                   <ul className="flex flex-col gap-4 px-4 mt-2">
                     {
                       internshipPackages.map((subItem1,subindex1)=>(
                         <Link href={subItem1.link} key={subindex1}>{subItem1.title}</Link>
                       )) }
                   </ul>
                 </div>
               </details>
               <details className="group" >
                 <summary className="list-none flex flex-row items-center justify-between mb-4"  onClick={()=>handleClick2()}>
                Internship Domains<GoChevronDown className={`${rotations2? 'rotate-180' : 'rotate-0'}`}/>
                 </summary>
                 <div>
                 <Link href='/InternshipDomain' className='text-[#8C52FF] text-xl'>Internship Domain</Link>
                   <ul className="flex flex-col gap-4 px-4 mt-2">
                     {
                       internshipDomains.map((subItem1,subindex1)=>(
                         <Link href={subItem1.link} key={subindex1}>{subItem1.title}</Link>
                       )) }
                   </ul>
                 </div>
               </details>
               <details className="group" >
                 <summary className="list-none flex flex-row items-center justify-between mb-4"  onClick={()=>handleClick3()}>
                Training and Learning Programs<GoChevronDown className={`${rotations3? 'rotate-180' : 'rotate-0'}`}/>
                 </summary>
                 <div>
                 <Link href='/TrainingPrograms' className='text-[#8C52FF] text-xl'>Training & Learning Programs</Link>
                   <ul className="flex flex-col gap-4 px-4 mt-4">
                     {
                       trainingPrograms.map((subItem1,subindex1)=>(
                         <Link href={subItem1.link} key={subindex1}>{subItem1.title}</Link>
                       )) }
                   </ul>
                 </div>
               </details>
             
           </nav>
  )
}

export default Navbar1Mobile