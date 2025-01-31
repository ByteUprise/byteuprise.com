import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import Footer from '@/components/footer'
const Careers = () => {
  return (
    <div className='min-h-screen bg-black text-white'>
        <Header/>
        <section className='flex flex-col items-center gap-8 mt-20 px-4'>
            <h1 className='text-[#8C52FF] font-bold text-6xl text-center'>Work at the heart of <br/>change</h1>
            <button className='border-2 border-solid border-[#8C52FF] text-3xl px-10 py-2'>Explore</button>
        </section>
        <section className='flex flex-col md:flex-row items-center gap-12 mt-20 px-4 lg:px-20'>
            <div>
                <h1 className='text-[#8C52FF] font-bold text-4xl mb-6'>Whatever you want to do</h1>
                <p className='text-white font-semi-bold text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
            <div className=''>
                <Image src={'/careers.png'} alt='carreers' width={400} height={350}></Image>
                <h1 className='text-[#8C52FF] font-bold text-4xl mb-6'>Grow your career</h1>
                <p className='text-white font-semi-bold text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 px-4 lg:px-20'>
            <Image src={'/careers1.png'} alt='carreers' width={500} height={500}></Image>
            <div>
                <h1 className='text-[#8C52FF] font-bold text-4xl mb-6'>Wherever you are in your career</h1>
                <p className='text-white font-semi-bold text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 mt-20 mb-20 px-4 lg:px-20'>
            <div>
                <h1 className='text-[#8C52FF] font-bold text-4xl mb-6'>You belong here</h1>
                <p className='text-white font-semi-bold text-2xl mb-6'>No two people are the same. By prioritizing six areas of well-being, we foster an inclusive environment where we all feel valued, seen and heard—we call this Net Better Off.</p>
                <button className='border-2 border-solid border-[#8C52FF] text-3xl px-16 py-2'>More</button>
            </div>
            <Image src={'/careers2.png'} alt='carreers' width={500} height={500}></Image>
        </section>
        <Footer/>
    </div>
  )
}

export default Careers