import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import Footer from '@/components/footer'
const technologies=[
  {
    image:'/journey1.png',
    text:"We're building technology that helps each person reach their full potential."
  },
  {
    image:'/journey2.png',
    text:"We're building technology that helps each person reach their full potential."
  },
  {
    image:'/journey2.png',
    text:"We're building technology that helps each person reach their full potential."
  }
  , {
    image:'/journey2.png',
    text:"We're building technology that helps each person reach their full potential."
  }
]
const Journey = () => {
  return (
    <div className='text-white bg-black min-h-screen'>
        <Header/>
        <section className='flex flex-col md:flex-row gap-16 items-center  px-[20px] md:px-[105px]'>
                    <div className='mt-32'>
                        <h1 className='text-[#8C52FF] font-bold lg:text-6xl text-[40px] mb-6 text-center lg:text-start'>Your journey here at Byteuprise</h1>
                        <p className='text-white font-semi-bold lg:text-2xl text-[16px] text-center lg:text-start'>Our benefits support your well-being at work and at home, so you can achieve your aspirations personally and professionally.</p>
                    </div>
                    <Image src={'/journey.png'} alt='carreers' width={500} height={500} className='mt-32'></Image>
        </section>
        <section className=' px-[20px] md:px-[105px] mt-32'>
            <h1 className='text-[#8C52FF] font-bold lg:text-5xl text-[32px] mb-6 text-center md:px-[100px]'>We&apos;re building technology that helps each person<span className='text-white'> reach their full potential.</span></h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-24 md:px-[50px] mt-24'>
              {
                technologies.map((item,index)=>(
                  <div className='border-2 border-gray-700' key={index}>
                    <Image alt='' src={item.image} width={600} height={300}></Image>
                    <div className='p-8 relative'>
                    <h1 className='text-semibold text-[20px] md:text-[36px]'>{item.text}</h1>
                    <button className='rounded-full py-2 px-4 bg-[#8C52FF] mt-4 relative left-[180px] md:left-[200px]'>Know More</button>
                    </div>
                  </div>
                ))
              }
            </div>
        </section>
        <section className='px-[20px] md:px-[105px] mt-32'>
          <h1 className='text-[32px] text-center md:text-5xl text-[#8C52FF] md:px-[100px]'>We&apos;re working with organizations around the world to<span className='text-white'> expand opportunities.</span></h1>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 border-2 border-gray-700 rounded-2xl mt-32 mb-24'>
            <Image alt='' width={700} height={500} src={'/journey3.png'} className='rounded-2xl'></Image>
            <div className='my-auto px-12 py-12 md:py-0'>
            <h1 className='text-[#8C52FF] font-bold lg:text-5xl text-[32px] mb-6 text-center lg:text-start'>Your financial well-being</h1>
            <p className='text-white font-semi-bold lg:text-2xl text-[16px] text-center lg:text-start'>Our benefits support your well-being at work and at home, so you can achieve your aspirations personally and professionally.</p>
            </div>
          </div>
        </section>
        <Footer/>
    </div>
  )
}

export default  Journey