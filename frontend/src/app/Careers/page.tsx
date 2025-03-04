import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import Footer from '@/components/footer'

const Careers = () => {
  return (
    <div className='bg-black text-white min-h-screen'> 
        <Header/>
        <section className='flex flex-col items-center gap-8 px-5 md:px-[105px] text-center'>
            <h1 className='text-[#8C52FF] font-bold text-4xl md:text-6xl mt-20 md:mt-36'>Work at the heart of <br/>change</h1>
            <button className='border-2 border-solid border-[#8C52FF] text-xl md:text-3xl px-10 py-2'>Explore</button>
        </section>
        <section className='flex flex-col md:flex-row items-center gap-12 mt-20 px-5 md:px-[105px]'>
            <div className='text-center md:text-left'>
                <h1 className='text-[#8C52FF] font-bold text-3xl md:text-4xl mb-6'>Whatever you want to do</h1>
                <p className='text-white font-semibold text-lg md:text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
            <div>
                <Image src={'/careers.png'} alt='careers' width={400} height={350} className='w-full max-w-[400px]'/>
                <h1 className='text-[#8C52FF] font-bold text-3xl md:text-4xl text-center md:text-left mt-6'>Grow your career</h1>
                <p className='text-white font-semibold text-lg md:text-2xl text-center md:text-left'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 px-5 md:px-[105px]'>
            <Image src={'/careers1.png'} alt='careers' width={500} height={500} className='w-full max-w-[500px]'/>
            <div className='text-center md:text-left'>
                <h1 className='text-[#8C52FF] font-bold text-3xl md:text-4xl mb-6'>Wherever you are in your career</h1>
                <p className='text-white font-semibold text-lg md:text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 mt-20 mb-20 px-5 md:px-[105px] items-center'>
            <div className='flex flex-col items-center text-center md:text-left'>
                <h1 className='text-[#8C52FF] font-bold text-3xl md:text-4xl mb-6'>You belong here</h1>
                <p className='text-white font-semibold text-lg md:text-2xl mb-6'>No two people are the same. By prioritizing six areas of well-being, we foster an inclusive environment where we all feel valued, seen and heard—we call this Net Better Off.</p>
                <button className='border-2 border-solid border-[#8C52FF] text-3xl px-16 py-2'>More</button>
            </div>
            <Image src={'/careers2.png'} alt='careers' width={500} height={500} className='w-full max-w-[500px]'/>
        </section>
        <Footer/>
    </div>
  )
}

export default Careers
