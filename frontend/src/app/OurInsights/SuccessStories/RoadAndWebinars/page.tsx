import Header from '@/components/Header/Header'
import React from 'react'
import Faqs from '../WebinarAndWorkshop/Faqs'
import Testimonial from '../WebinarAndWorkshop/Testimonial'
import MostPopular from './Most'
import Footer from '@/components/footer'
import WebinarDetails from './web'
import Transcript from './trans'
import WebinarPage from './top'

const RoadAndWebinars
 = () => {
  return (
    <div className='bg-black text-white'>
        <Header/> 
        <WebinarPage/>
        <Transcript/>
       <WebinarDetails/>
       <MostPopular/>
        <Testimonial/>
        <Faqs/>
        <Footer/>
        
    </div>
  )
}

export default RoadAndWebinars
