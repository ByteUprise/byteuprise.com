import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Image from 'next/image'
import React from 'react'
const community = () => {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
         <section className='flex flex-col md:flex-row gap-16 items-center mt-20 md:mt-32 px-[20px] md:px-[105px]'>
            <div>
                <h1 className='text-white font-bold lg:text-[60px] md:text-[50px] text-[32px] mb-6 text-center lg:text-start'><span className='text-[#8C52FF]'>Whoever</span> you are, <span className='text-[#8C52FF]'>wherever</span>  you are from, you belong here</h1>
                <p className='text-white font-semi-bold lg:text-[24px] md:text-[24px] text-[16px]  text-center lg:text-start'>We create a welcoming workplace where everyone feels valued. Through connection, community, and flexible work options, we support you in both work and life. Join us and be part of a culture where you truly belong.</p>
            </div>
            <Image src={'/community.png'} alt='carreers' width={600} height={500}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 px-[20px] md:px-[105px]'>
            <div>
                <h1 className='text-white font-bold lg:text-[60px] md:text-[50px] text-[32px] mb-6 text-center lg:text-start'>Advancing a <span className='text-[#8C52FF]'>culture of equality</span></h1>
                <p className='text-white font-semi-bold lg:text-2xl text-[16px]  lg:text-start'style={{ textAlign: 'justify' }}>We believe that everyone deserves to feel valued and connected at work. That’s why we focus on building a strong sense of community and offering flexible work options that support both career growth and personal well-being. Our goal is to create a workplace where everyone can thrive, feel supported, and truly belong.</p>
            </div>
            <Image src={'/community1.png'} alt='carreers' width={400} height={600}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 mb-20 px-[20px] md:px-[105px]'>
            <Image src={'/community2.png'} alt='carreers' width={500} height={500}></Image>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-[60px] md:text-[50px] text-[32px] mb-6 text-center lg:text-start'>Our commitments</h1>
                <p className='text-white font-semi-bold lg:text-2xl text-[16px] mb-4 text-center lg:text-start'>We are committed to building an exceptional workplace culture that fosters connection and community while providing the flexibility needed for a healthy work-life balance. Join us in creating a thriving environment for all.</p>
            </div>
        </section>
        <section className='flex flex-wrap justify-center gap-10 pb-20'>
            <div className='w-[350px] h-[450] bg-[#0F0404] rounded-xl border border-[#8C52FF]'></div>
            <div className='w-[350px]  h-[450] bg-[#0F0404] border border-[#8C52FF] rounded-xl'></div>
            <div className='w-[350px]  h-[450] bg-[#0F0404] border border-[#8C52FF] rounded-xl'></div>
        </section>
        <Footer/>
    </div>
  )
}

export default community