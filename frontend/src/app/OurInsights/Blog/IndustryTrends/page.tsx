import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import React from 'react'
import Trend from '../Trend'
import Dashboard from '../Dashboard'

const IndustryTrends = () => {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
        <Trend/>
        <Dashboard/>
        <Footer/>
    </div>
  )
}

export default IndustryTrends