"use client"
import React, { useState, MouseEvent } from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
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
        title: 'UI Design Fundamentals',
        description: 'Master the principles of visual design, typography, color theory, and layout composition.',
        logo: '/UI1.png'
    },
    {
        title: 'UX Research',
        description: 'Master the principles of visual design, typography, color theory, and layout composition.',
        logo: '/programLearn2.png'
    },
    {
        title: 'ProtoTyping',
        description: 'Master the principles of visual design, typography, color theory, and layout composition.',
        logo: '/IDP10.png'
    }
]

const UiUxDesign = () => {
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
        <div className='min-h-screen bg-black text-white'>
            <Header />
            <section className='px-[20px] md:px-[105px] grid grid-cols-1 md:grid-cols-2'>
                <div className='mt-36 flex flex-col gap-8'>
                    <h1 className='text-white font-bold text-center md:text-left text-[40px] md:text-6xl'>
                        Launch Your Career in <span className='text-[#8C52FF]'>UIUX Design</span>
                    </h1>
                    <p className='text-white text-justify md:text-left text-2xl'>
                        Join our UIUX Design internship program and work on real projects with experienced designers. Learn modern tools and methodologies while building your portfolio.
                    </p>
                    <Startapplicationbutton />
                </div>
                <div className='p-4 mt-20'>
                    <Image src={'/uiuxlogo.gif'} alt='logo' width={810} height={698} />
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
                    <p className='text-[#8c52FF] text-xl text-center mb-4'>Program details</p>
                    <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>
                        What You&apos;ll Learn
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {programsLearn.map((item, index) => (
                            <div key={index} className='flex flex-col gap-4 md:p-8'>
                                <Image src={item.logo} alt='learn' width={100} height={100} className='p-4 bg-[#8c52FF] rounded-2xl mx-auto' />
                                <h1 className='text-white font-SemiBold text-[20px]'>{item.title}</h1>
                                <p className='text-[16px]'>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-[20px] md:px-[105px]">
                <div className="flex flex-col items-center gap-2">
                    <p className='text-center text-[#8C52FF] text-2xl mb-4'>Projects</p>
                    <h1 className="text-white text-[32px] md:text-4xl font-bold mb-16">Sample Work</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {workProcess.map((item, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col items-center text-center border-2 rounded-b-2xl border-gray-600 bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
                        >
                            <div className="relative z-10">
                                <Image src={item.img} alt='work' width={470} height={250} className="rounded-t-2xl object-cover h-[250px]" />
                                <div className='p-6'>
                                    <h1 className="text-white text-[24px] font-medium mb-4">
                                        {item.title}
                                    </h1>
                                    <p className="text-white text-[16px] mb-4">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <JoinProcess />

            <section>
                <p className='text-center text-[#8C52FF] text-2xl mb-4'>Testimonals</p>
                <h1 className='text-white text-center text-4xl font-bold mb-16'>What Our Interns Say</h1>
                <Interns />
            </section>

            <section className='px-[20px] md:px-[105px] mt-20'>
                <h1 className='text-white text-4xl text-center font-bold mb-4'>Apply Now</h1>
                <h3 className='text-white text-xl text-center mb-16'>
                    Ready to start your journey? Fill out the form below to apply for UIUX design internship program
                </h3>
                <ApplyNow />
            </section>

            <EmpowerCoders />
            <Footer />
        </div>
    );
}

export default UiUxDesign;
