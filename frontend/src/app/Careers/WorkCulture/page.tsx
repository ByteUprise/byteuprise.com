import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import Image from 'next/image'
import React from 'react'

const WorkCulture = () => {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
         <section className='flex flex-col md:flex-row gap-16 items-center mt-16  md:mt-36 px-[20px] lg:px-[105px]'>
            <Image src={'/workculture.png'} alt='carreers' width={500} height={500}></Image>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-[60px] md:text-[50px] text-[32px]] mb-6 text-center lg:text-start'>Wherever you are, you’ll work at the heart of change</h1>
                <p className='text-white font-semi-bold lg:text-[24px] md:text-[24px] text-[16px]  text-center lg:text-start' style={{ textAlign: 'justify' }}>We are dedicated to cultivating an exceptional workplace culture that emphasizes connection and community. By offering the flexibility necessary for a balanced work-life experience, we support our employees in thriving both personally and professionally. .</p>
            </div>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20  px-[20px] lg:px-[105px]'>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-[60px] md:text-[50px] text-[32px] mb-6 text-center lg:text-start'>Flex and connect</h1>
                <p className='text-white font-semi-bold lg:text-[24px] md:text-[24px] text-[16px] text-justify lg:text-start'> 
                We are committed to fostering a thriving workplace culture by strengthening connections, building a sense of community, and offering the flexibility needed to balance work and life. Our goal is to create a more engaging, supportive, and adaptable work environment where everyone can thrive..</p>
            </div>
            <Image src={'/workculture1.png'} alt='carreers' width={500} height={500}></Image>
        </section>
        <section className='flex flex-col md:flex-row gap-16 items-center mt-20 mb-20 px-[20px] lg:px-[105px]'>
            <div>
                <h1 className='text-[#8C52FF] font-bold lg:text-[60px] md:text-[50px] text-[32px] mb-6 text-center lg:text-start'>You’re welcome here</h1>
                <p className='text-white font-semi-bold lg:text-[24px] md:text-[24px] text-[16px]    mb-4 text-center lg:text-start'>We value diversity and inclusion because they bring new ideas and drive success. By hiring people from all backgrounds, we create a supportive and innovative workplace. See how we&apos;re making inclusion a priority.</p>
                <div className='flex justify-center lg:justify-start'>
                <button className='border-2 border-solid border-[#8C52FF] py-2 px-4 text-bold lg:text-xl rounded-xl text-[16px]'>See our communities</button>
                </div>
            </div>
            <Image src={'/workculture2.png'} alt='carreers' width={500} height={500}></Image>
        </section>
        <Footer/>
    </div>
  )
}

export default WorkCulture
