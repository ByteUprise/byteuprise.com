import React from 'react'
import Image from 'next/image'
const interns=[
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern3.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern4.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern5.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern3.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern4.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern5.png'
    }
]
const Interns = () => {
  return (
      <div className='relative lg:pl-16'>
            <div className='flex flex-row items-center overflow-x-auto scrollbar-hide gap-6'>
               {interns.map((item,index)=>(
                <div className='flex flex-row flex-shrink-0  gap-4 bg-white rounded-2xl  w-[400px] md:w-[600px]  px-4 relative overflow-hidden' key={index}>
                    <Image src={item.image} alt='intern' width={200} height={70}  className='w-40 md:w-50 md:h-17 md:px-6 relative md:top-[40px]'></Image>
                    <div className='flex flex-col md:gap-4 py-4'>
                        <Image src={'/images/quote.png'} alt='quote' width={60} height={60} className='w-8 h-8 md:w-15 md:h-15'></Image>
                        <h1 className='text-black text-[18px] md:text-xl font-bold'>Empowering Interns to Thrive and Innovate at ByteUprise</h1>
                        <p className='text-black'>Working as an intern at ByteUprise was an incredible learning experience! The supportive team and real-world projects helped me grow both professionally and personally.</p>
                        <div>
                            <h2 className='text-black font-bold'>{item.name}</h2>
                            <p className='text-black'>{item.domain}</p>
                        </div>
                    </div>
                </div>
               ))} 
            </div>
            </div>
  )
}

export default Interns