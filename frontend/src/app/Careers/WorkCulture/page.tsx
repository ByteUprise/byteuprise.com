import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Image from 'next/image'
import React from 'react'
const WorkCulture = () => {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
         <section className='flex flex-col md:flex-row gap-16 items-center mt-16 md:mt-36 px-[20px] lg:px-[105px]'>
            <Image src={'/workculture.png'} alt='carreers' width={700} height={600}></Image>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-6xl text-[40px] mb-6 text-center lg:text-start'>Wherever you are, you’ll work at the heart of change</h1>
                <p className='text-white font-semi-bold lg:text-2xl text-[20px] text-center lg:text-start'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20  px-[20px] lg:px-[105px]'>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-6xl text-[32px] mb-6 text-center lg:text-start'>Flex and connect</h1>
                <p className='text-white font-semi-bold lg:text-2xl text-[16px] text-center lg:text-start'> We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
            <Image src={'/workculture1.png'} alt='carreers' width={500} height={500}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 mb-20 px-[20px] lg:px-[105px]'>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-6xl text-[32px] mb-6 text-center lg:text-start'>You’re welcome here</h1>
                <p className='text-white font-semi-bold lg:text-2xl text-[16px] mb-4 text-center lg:text-start'>We live our belief that a diverse workforce is a better workforce. We actively hire people from diverse backgrounds and different perspectives. When all of our unique experiences come together, we can innovate and reinvent anything. Find out how we’re taking action to be the world’s most inclusive company.</p>
                <div className='flex justify-center lg:justify-start'>
                <button className='border-2 border-silid border-[#8C52FF] py-2 px-4 text-bold lg:text-xl rounded-xl text-[16px]'>See our communities</button>
                </div>
            </div>
            <Image src={'/workculture2.png'} alt='carreers' width={500} height={500}></Image>
        </section>
        <Footer/>
    </div>
  )
}

export default WorkCulture