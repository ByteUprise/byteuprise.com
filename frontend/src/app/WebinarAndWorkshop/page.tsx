import React from 'react';
import Hero from "./Hero";
import Categories from './Categories';
import Featured from './Featured';
import Whyattend from './Whyattend';
import Testimonial from './Testimonial';
import Faqs from "./Faqs"

import Header from '@/components/Header/Header';

import Footer from '@/components/newFooter/newfooter';

export default function page() {
  return (
    <div className='overflow-x-hidden bg-black text-white'>
      <Header/>
        <Hero/>
        <Categories/>
        <Featured/>
        <Whyattend/>
        <Testimonial/>
        <Faqs/>
        <Footer/>
    </div>
  )
}

