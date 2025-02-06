import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Image from 'next/image'
import React from 'react'
const community = () => {
  return (
    <div className='bg-black text-white'>
        <Header/>
         <section className='flex flex-col md:flex-row gap-16 items-center mt-20 px-4 lg:px-20'>
            <div>
                <h1 className='text-white font-bold text-6xl mb-6'><span className='text-[#8C52FF]'>Whoever</span> you are, <span className='text-[#8C52FF]'>wherever</span>  you’re from, you belong here</h1>
                <p className='text-white font-semi-bold text-2xl'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
            <Image src={'/community.png'} alt='carreers' width={600} height={500}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 px-4 lg:px-20'>
            <div>
                <h1 className='text-white font-bold text-5xl mb-6'>Advancing a <span className='text-[#8C52FF]'>culture of equality</span></h1>
                <p className='text-white font-semi-bold text-2xl'> We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
            <Image src={'/community1.png'} alt='carreers' width={400} height={600}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 mb-20 px-4 lg:px-20'>
            <Image src={'/community2.png'} alt='carreers' width={500} height={500}></Image>
            <div>
                <h1 className='text-[#8C52FF] font-bold text-5xl mb-6'>Our commitments</h1>
                <p className='text-white font-semi-bold text-2xl mb-4'>We strive to create exceptional workplace culture experiences by building connection and community, and providing the flexibility we all need in work and life to support our.</p>
            </div>
        </section>
        <section className='grid grid-cols-1 md:grid-cols-3 gap-8 px-2 md:px-24 mb-16'>
            <div className='w-[350px] h-[450] bg-[#0F0404] rounded-xl'></div>
            <div className='w-[350px]  h-[450] bg-[#0F0404]'></div>
            <div className='w-[350px]  h-[450] bg-[#0F0404]'></div>
        </section>
        <Footer/>
    </div>
  )
}

export default community