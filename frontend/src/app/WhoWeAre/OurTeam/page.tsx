import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import React from 'react'

const OurTeam = () => {
  return (
    <div className='bg-white text-gray-900 overflow-x-hidden'>
      <Header />
      <section className='mt-16 px-5 flex flex-col items-center text-center'>
        <h1 className='text-gray-900 lg:text-[70px] text-[32px] font-bold mb-10'>Our Team, Our Strength</h1>
        <p className='lg:text-2xl text-[20px] mb-8 max-w-3xl'>Together, we strive to deliver the best solutions for our clients, while also supporting each other&apos;s growth and development.</p>
      </section>
      <section className='px-5 md:px-[105px] mb-24 text-center'>
        <h2 className='text-gray-900 font-bold lg:text-5xl text-[32px] mb-12 mt-16'>Our Vision</h2>
        <p className='lg:text-2xl text-[16px] max-w-4xl mx-auto'>We will empower brands to create meaningful connections with their audiences in the digital world, improving brand engagement, digital transformation, and user experience through advanced technology and original ideas.</p>
      </section>
      <section className='mb-24 px-5 md:px-[105px] text-center'>
        <h2 className='text-gray-900 lg:text-5xl font-bold mb-4 text-[32px]'>Meet Our Team</h2>
        <p className='lg:text-xl text-[16px] mb-10'>Our philosophy is simple: hire great people and give them the resources and support to do their best work.</p>
        <div className='mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm'>
          <p className='text-gray-900 font-bold text-2xl'>Pratik Jaypurkar</p>
          <p className='text-gray-700 text-xl mt-2'>Founder &amp; CEO</p>
        </div>
      </section>
      <Footer />
    </div>
  )
}
export default OurTeam
