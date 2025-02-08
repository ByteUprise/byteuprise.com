import React from 'react'
import Featured from './Featured'
import Update from "./Update"
import Categories from './Categories'
import Trend from "./Trend"
import Dashboard from './Dashboard'
import Tutorial from './Tutorial'
import Article from './Article'

import Header from '@/components/Header/Header'
import Footer from '@/components/footer'

export default function page() {
  return (
    <div className='overflow-x-hidden bg-black text-white'>
        <Header/>
        <Featured/>
        <Update/>
        <Categories/>
        <Trend/>
        <Dashboard/>
        <Tutorial/>
        <Article/>
        <Footer/>
    </div>
  )
}
