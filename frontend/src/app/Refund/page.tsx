import React from 'react'
import Refund from './Refund';
import Header from '@/components/Header/Header';
import Footer from '@/components/footer';

function page() {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
        <Refund/>
        <Footer/>
    </div>
  )
}

export default page