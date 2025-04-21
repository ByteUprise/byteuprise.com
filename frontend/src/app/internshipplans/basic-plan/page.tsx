import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import React from 'react'
import Plan from './Plan'
import Journey from './Journey'
import Skills from '../essential-plan/Skills'
import ProgramFeature from '../essential-plan/ProgramFeature'
import ProgramTimeline from '../essential-plan/ProgramTimeline'

const BasicPlan = () => {
  return (
    <div className='text-white bg-black overflow-x-hidden'>
        <Header/>
        <Plan/>
        <ProgramFeature/>
        <ProgramTimeline/>
        <Skills/>
        <Journey/>
        <Footer/>
    </div>
  )
}

export default BasicPlan