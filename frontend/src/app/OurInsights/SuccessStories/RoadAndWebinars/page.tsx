import Header from '@/components/Header/Header'
import React from 'react'
import Faqs from '../WebinarAndWorkshop/Faqs'
import Testimonial from '../WebinarAndWorkshop/Testimonial'
import MostPopular from './Most'
import Footer from '@/components/footer'

const RoadAndWebinars
 = () => {
  return (
    <div className='bg-black text-white'>
        <Header/>
        <MostPopular/>
        <Testimonial/>
        <Faqs/>
        <Footer/>
    </div>
  )
}

export default RoadAndWebinars
