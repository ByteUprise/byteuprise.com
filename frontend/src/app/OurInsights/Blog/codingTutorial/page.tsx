import Header from '@/components/Header/Header'
import React from 'react'
import Tutorial from '../Tutorial'
import Footer from '@/components/footer'

const CodingTutorial = () => {
  return (
    <div className='bg-black text-white relative min-h-screen'>
        <Header/>
        <Tutorial/>
        <Footer/>
    </div>
  )
}

export default CodingTutorial