"use client"
import React from 'react'
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Interns from '@/components/Interns'
import EmpowerCoders from '@/components/EmpowerCoders'
import Image from 'next/image'
import { useState, MouseEvent } from 'react'
import Startapplicationbutton from '@/components/Buttons/Startapplicationbutton'
import { FaShieldAlt } from "react-icons/fa";
import ApplyProcess from '@/app/internshipplans/ApplicationProcess'
import ApplyNow from '@/components/internshipDomain/ApplyNow'

const workProcess = [
  {
    title: 'Threat Analysis',
    description: 'Designing and implementing security architecture, managing security devices and developing security policies.',
    img: '/Threat.jpg'
  },
  {
    title: 'Security Controls Implementation',
    description: 'Designing and implementing security architecture, managing security devices and developing security policies.',
    img: '/cybercontrol.jpg'
  },
  {
    title: 'Security Analyst',
    description: 'Designing and implementing security architecture, managing security devices and developing security policies.',
    img: '/cybersecurity.jpg'
  }
]

const programsLearn = [
  {
    title: 'Network Security',
    description: 'Explore techniques to secure and monitor computer networks, including firewalls, intrusion detection systems, and VPNs.',
    logo: <FaShieldAlt className="text-4xl" />,
  },
  {
    title: 'Ethical Hacking',
    description: 'Learn ethical hacking methodologies and tools to identify and rectify vulnerabilities in systems and networks.',
    logo: <FaShieldAlt className="text-4xl" />,
  },
  {
    title: 'Penetration Testing',
    description: 'Acquire skills in ethical hacking through penetration testing, evaluating systems and applications for potential weaknesses.',
    logo: <FaShieldAlt className="text-4xl" />,
  }
]

const CyberSecurity: React.FC = () => {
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
        <div className='mt-24 md:mt-36 flex flex-col gap-8'>
          <h1 className='text-white font-bold text-center md:text-left  lg:text-[70px] md:text-[60px] text-[40px]'>
            Launch Your Career in <span className='text-[#8C52FF]'>Cyber Security</span>
          </h1>
          <p className='text-white text-center md:text-left lg:text-[24px] text-[16px] md:text-2xl'>
            Join our CyberSecurity internship program and work on real projects with experienced security professionals. Learn modern tools and methodologies while building your portfolio.
          </p>
          <Startapplicationbutton />
        </div>
        <div className='mx-auto mt-16 md:mt-36'>
          <Image src={'/Cyber.jpg'} alt='logo' width={600} height={580} className='' />
        </div>
      </section>

      <section className="max-w-7xl mx-auto my-24 text-center mb-12 px-[20px] md:px-[72px] ">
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
          <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What You&apos;ll Learn</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {
              programsLearn.map((item, index) => (
                <div key={index} className='flex flex-col items-center gap-4 md:p-12'>
                  <div className='p-8 bg-[#8c52FF] w-[100px] h-[100px] rounded-full'>{item.logo}</div>
                  <h1 className='text-white font-SemiBold text-[20px]'>{item.title}</h1>
                  <p className='text-[16px]'>{item.description}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="px-[20px] md:px-[105px] py-8 md:py-16">
        <div className="flex flex-col items-center gap-2">
          <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Projects</p>
          <h1 className="text-white text-[32px] md:text-4xl font-bold mb-16">
            Sample Work
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-items-center">
          {workProcess.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-8 border-2 rounded-b-2xl border-gray-600 bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
            >
              <div className="relative z-10">
                <Image src={item.img} alt='work' width={470} height={50} className="object-cover h-[250px]" />
                <div className='p-6'>
                  <h1 className="text-white-400 text-[24px] mb-4">
                    {item.title}
                  </h1>
                  <p className="text-white-300 mb-8">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ApplyProcess />

      <section className='mt-20'>
        <p className='text-center text-[#8C52FF] text-[16px] md:text-2xl mb-4'>Testimonials</p>
        <h1 className='text-white text-center text-[32px] md:text-4xl font-bold mb-16'>What Our Interns Say</h1>
        <Interns />
      </section>

      <section className='px-[20px] md:px-[105px] mt-20'>
        <h1 className='text-white lg:text-[60px] md:text-[50px] text-[32px] text-center font-bold mb-4'>Apply Now</h1>
        <h3 className='text-white text-[20px] md:text-xl text-center mb-16'>Ready to start your journey? Fill out the form below to apply for the UI/UX design internship program</h3>
        <ApplyNow />
      </section>

      <EmpowerCoders />
      <Footer />
    </div>
  )
}

export default CyberSecurity;
