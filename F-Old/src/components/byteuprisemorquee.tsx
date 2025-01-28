import React from 'react'
import Image from 'next/image'
import '../styles/marquee.css'

const items=[
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    },
    {
        title:'BYTEUPRISE',
        icon:'/star.png'
    }
]
const Byteuprisemorquee = () => {
  return (
   <section className="overflow-hidden relative">
               <div className="my-marquee-content bg-[#8C52FF]">
                   <div className="my-marquee-animate px-8">
                      
                        {items.map((item,index)=>(
                            <div className='flex  items-center gap-8 py-4' key={index}>
                             <h1 className='text-white text-3xl font-bold'>{item.title}</h1>
                             <Image src={item.icon} alt='star' width={30} height={30} className='mr-20'></Image>
                             </div>
                        ))}
                   </div>
               </div>
           </section>
  )
}

export default Byteuprisemorquee