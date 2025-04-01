import Library from '@/app/UserDashboard/ResourceAndLearning/Library'
import Footer from '@/components/footer'
import Header from '@/components/Header/Header'

import React from 'react'

const Ebooks = () => {
  return (
    <div className='bg-black text-white'>
        <Header/>
        <Library/>
        <Footer/>
    </div>
  )
}

export default Ebooks