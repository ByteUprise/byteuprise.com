import Card from '@/app/UserDashboard/Internships/Card'
import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import React from 'react'

const InternshipTracks = () => {
  return (
    <div className='bg-black text-white'>
        <Header/>
        <section className=''>
                <div className=" bg-black text-white px-2 md:py-24">
                  <h1 className="text-3xl font-bold text-center">
                    Internship Programs
                  </h1>
                  <p className="text-center text-[16px] text-gray-400  mt-[20px] mb-8">
                    Discover opportunities to gain hands-on experience and kickstart
                    your career with<br></br> our industry-leading internship programs.
                  </p>
        
                  <Card/>
                </div>
              </section>
              <Footer/>
    </div>
  )
}

export default InternshipTracks