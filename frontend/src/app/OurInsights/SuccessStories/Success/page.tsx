import Header from '@/components/Header/Header'
import React from 'react'
import { TiTick } from 'react-icons/ti'
const Success = () => {
  return (
    <div className='text-white bg-black relative min-h-screen'>
        <Header/>
        <div className='pb-32'>
        <div className='w-[350px] md:w-[550px] h-[550px] mx-auto relative top-[150px] bg-white rounded-2xl mb-32'>
            <div className='h-[300px] bg-[#8C52FF] rounded-t-2xl'>
                <TiTick className='text-[#6EFF00] text-[150px] md:text-[200px] mx-auto top-[5vh] relative'/>
                <h1 className='text-white text-bold text-[28px] md:text-[32px] text-center mt-12'>SUCCESS</h1>
            </div>
            <div className='mt-20'>
                <h1 className='text-[28px] text-black font-bold text-center'>Thanks for Registering!</h1>
                <p className='text-black text-[28px] text-center'>Your registration has been successfull! </p>
            </div>

        </div>
        </div>
    </div>
  )
}

export default Success