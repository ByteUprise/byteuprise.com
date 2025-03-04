import React from 'react'
import TermsCondition from './TermsCondition';
import Header from '@/components/Header/Header';
import Footer from '@/components/footer';

function page() {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
       <Header/>
        <TermsCondition />
       
        <Footer/>
    </div>
  )
}

export default page