"use client"
import React from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
import { useState, MouseEvent } from 'react'
import Startapplicationbutton from '@/components/Buttons/Startapplicationbutton'
import JoinProcess from '@/components/internshipDomain/JoinProcess'
import ApplyNow from '@/components/internshipDomain/ApplyNow'

const workProcess = [
    {
        title: 'mobile app redesign',
        description: 'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img: '/samplework1.png'
    },
    {
        title: 'E-commerce Website',
        description: 'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img: '/samplework2.png'
    },
    {
        title: 'Analytics Dashboard',
        description: 'Redesigned a fitness app tracking app with improved user experience and modern interface',
        img: '/samplework3.png'
    }
]

const programsLearn = [
    {
        title: 'Programming Basics',
        description: 'Learn the basics of programming to build foundation for development.',
        logo: '/UI1.png'
    },
    {
        title: 'Web Development',
        description: 'Master HTML, CSS, and JavaScript to create interactive web applications.',
        logo: '/programLearn2.png'
    },
    {
        title: 'Software Architecture',
        description: 'Understand the principles of designing scalable and efficient software systems.',
        logo: '/IDP10.png'
    }
]

const SoftwareDevelopment = () => {
    const [glowStyle, setGlowStyle] = useState({});

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        setGlowStyle({
            background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 40%)`,
            transition: 'background 0.1s ease-out',
            transform: 'scale(1.0)',
        });
    };

    return (
        <div className='bg-black text-white'>
            <Header />
            <section className='px-[20px] md:px-[105px] grid grid-cols-1 md:grid-cols-2 '>
                <div className='mt-24 md:mt-36 flex flex-col gap-8'>
                    <h1 className='text-white font-bold lg:text-[70px] md:text-[60px] text-[40px] '>Launch Your Career in <span className='text-[#8C52FF]'>Software Development</span></h1>
                    <p className='text-white text-center text-[16px] lg:text-[24px] lg:text-start  md:text-2xl'>Join our Software Development internship program and work on real projects with experienced professionals. Learn modern tools and methodologies while building your portfolio.</p>
                    <Startapplicationbutton />
                </div>
                <div className='p-4 mt-16 md:mt-36 mx-auto'>
                    <Image src={'/soft.webp'} alt='logo' width={610} height={498} className='rounded-2xl' />
                </div>
            </section>
            <section className="max-w-7xl mx-auto my-24 text-center mb-12 px-[20px] md:px-[72px]">
                <div
                    className="bg-black rounded-[50px] p-8 md:p-12"
                    style={{
                        ...glowStyle,
                        border: '1px solid #8c52FF',
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
                >
                    <p className='text-[#8c52FF] text-[16px] md:text-xl text-center mb-4'>Program details</p>
                    <h1 className='text-white text-center text-[32] md:text-4xl font-bold mb-16'>What You&apos;ll Learn</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {
                            programsLearn.map((item, index) => (
                                <div key={index} className='flex flex-col items-center gap-4 md:p-12'>
                                    <Image src={item.logo} alt='learn' width={100} height={100} className='p-4 bg-[#8c52FF] rounded-2xl' />
                                    <h1 className='text-white font-SemiBold text-[20px]'>{item.title}</h1>
                                    <p className='text-[16px]'>{item.description}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </section>
            <section className="py-8 md:py-16 px-[20px] md:px-[105px]">
                <div className="flex flex-col items-center gap-2">
                    <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Projects</p>
                    <h1 className="text-white text-[32px] md:text-4xl font-bold mb-16">
                        Sample Work
                    </h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {workProcess.map((item, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col items-center text-center justify-between border-2 rounded-b-2xl border-gray-600 bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
                        >
                            <Image src={item.img} alt='work' width={470} height={50} className="rounded-t-2xl" />
                            <div className='p-6 flex flex-col items-center'>
                                <h1 className="text-white text-[24px] font-semibold mb-4">{item.title}</h1>
                                <p className="text-white text-[16px]">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <JoinProcess />
            <section>
                <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Testimonials</p>
                <h1 className='text-white text-center lg:text-4xl text-[32px] font-bold mb-16'>What Our Interns Say</h1>
                <Interns />
            </section>
            <section className='px-[20px] md:px-[105px] mt-20'>
                <h1 className='text-white lg:text-[60px] md:text-[50px] text-[32px] text-center font-bold mb-4'>Apply Now</h1>
                <h3 className='text-white text-[20px] md:text-xl text-center mb-16'>Ready to start your journey? Fill out the form below to apply for Software development internship program</h3>
                <ApplyNow />
            </section>
            <EmpowerCoders />
            <Footer />
        </div>
    )
}

export default SoftwareDevelopment
