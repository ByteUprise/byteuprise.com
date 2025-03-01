"use client"
import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import Image from 'next/image'
import React from 'react'
import { useEffect,useRef } from 'react'
import './team.css'
import { CiPlay1 } from 'react-icons/ci'
const team=[
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    },
    {
        name:'Jhon martin',
        profession:'CEO',
        image:'/teammember.png'
    }
]
const OurTeam = () => {
     const scrollContainerRef = useRef<HTMLDivElement>(null);
    
      useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return;
    
        let animationFrameId: number;
    
        const scroll = () => {
          if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
            scrollContainer.scrollLeft = 0;
          } else {
            scrollContainer.scrollLeft += 1;
          }
          animationFrameId = requestAnimationFrame(scroll);
        };
    
        animationFrameId = requestAnimationFrame(scroll);
    
        return () => {
          cancelAnimationFrame(animationFrameId);
        };
      }, []);
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
        <section className='mt-16 flex flex-col items-center'>
            <h1 className='text-white lg:text-[70px] text-[40px] text-center font-bold mb-10 '>Our Team,<br/> Our Strength</h1>
            <p className='text-center lg:text-2xl text-[20px] mb-8'>Together, we strive to deliver the best solutions for our clients,<br/> while also supporting each other’s growth and development</p>
            <div className='pl-4 pr-4 lg:p-0'>
            <Image src={'/team1.png'} alt='' width={1000} height={500} className=''></Image>
            <CiPlay1 className='relative mx-auto  p-4 text-white rounded-full'/>
            </div>
        </section>
        <section className='px-[20px] md:px-[105px] mb-24'>
            <h1 className='text-white text-center font-bold lg:text-5xl  text-[32px] mb-12 md:mb-24 mt-16'>Our Vision</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-16'>
                <p className='lg:text-2xl  text-[16px] text-center'>We aim to innovate and create impactful digit experiences that empower brands to succeed and connect meaningfully with their audiences in a dynamic digital landscape. We aim to innovate and create impactful digit experiences that empower brands to succeed and connect meaningfully with their audiences in a dynamic digital landscape.</p>
                <div className='flex flex-col md:flex-row gap-20 md:pl-0 md:ml-0 pl-2 ml-16'>
                    <Image src={'/team3.png'} alt='team' width={200} height={200} className='team' id='team1'></Image>
                    <Image src={'/team2.png'} alt='team' width={200} height={200} className='team' id='team2'></Image>
                </div>
            </div>
        </section>
        <section className='mb-24 px-[20px] md:px-[105px]'>
            <h1  className='text-white lg:text-5xl text-center font-bold mb-4 mt-40 pl-4 pr-4 lg:p-0 text-[32px]'>Meet our beautiful team</h1>
            <p className='text-center lg:text-xl text-[16px] mb-8 pl-4 pr-4 lg:p-0 '>Our philosophy is simple; hire great people and give them the resources and support to do their best work.</p>
            <div className='relative overflow-hidden lg:pl-16 lg:pr-16'>
            <div className='flex gap-16 overflow-x-hidden' ref={scrollContainerRef}>
                {
                    team.map((member,index)=>(
                        <div key={index} className=''>
                            <Image src={member.image} alt='image' width={250} height={250}></Image>
                            <div className='relative bg-white rounded-2xl p-2 w-[244px] top-[-73px]'>
                               <p className='text-black font-bold text-xl'>{member.name}</p>
                               <p className='text-gray-900 text-xl'>{member.profession}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
            </div>
        </section>
        <section className=' relative md:pl-64 mb-24 px-[20px] md:px-[105px]'>
            <div className='flex flex-col md:flex-row items-center justify-between'>
                <div className='flex flex-col gap-20 md:w-1/3'>
                    <Image src={'/team3.png'} alt='team' width={200} height={200} className='team' id='team1'></Image>
                    <Image src={'/team2.png'} alt='team' width={200} height={200} className='team' id='team2'></Image>
                </div>
                <div className=' md:w-1/3 relative md:left-[-70px] mb-20 mt-20 md:mb-0 md:mt-0 px-2'>
                    <h1 className='text-white text-center font-bold lg:text-4xl text-[32px] md:text-4xl mb-4'>Where Creativity meets cutting edge technology</h1>
                    <p className='lg:text-xl text-[16px] text-center'>We believe in the power of creativity to transform ideas into impactful digital experiences. Founded with a passion for innovation, we are a team of visionary creators. Strategic thinkers and tech professionals dedicated to bringing your trend’s story to</p>
                </div>
                <div className='flex flex-col gap-20  md:w-1/3'>
                    <Image src={'/team2.png'} alt='team' width={200} height={200} className='team' id='team2'></Image>
                    <Image src={'/team3.png'} alt='team' width={200} height={200} className='team' id='team1'></Image>
                </div>
            </div>
        </section>
        <Footer/>
    </div>
  )
}

export default OurTeam