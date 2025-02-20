import React from 'react'
import Image from 'next/image'
export default function Hero() {
  return (
    <div className='bg-black text-white pt-20 pb-10'>
      <Image src='/images/R-1.png' alt='image' className='lg:h-[600px] lg:w-full md:h-[500px] sm:h-[300px] h-[auto] pl-3 pr-3' height={600} width={1200}/>
    </div>
  )
}
