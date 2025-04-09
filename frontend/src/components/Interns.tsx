import React from 'react'
import Image from 'next/image'

const graduates = [
  {
    name: 'Kiran Kumar',
    domain: 'B.E. in IT, BITS Pilani',
    image: '/images/newgraduate6.png',
    description: 'Dedicated to merging technology and design. Passionate about UI/UX principles.',
  },
  {
    name: 'Ravi Sharma',
    domain: 'MBA in TT, IIM Bangalore',
    image: '/images/newgraduate1.png',
    description: 'Passionate about driving business transformations. Focused on leveraging AI&ML.',
  },
  {
    name: 'Neha Patel',
    domain: 'B.Tech in CS, IIT Delhi',
    image: '/images/newgraduate2.png',
    description: 'Expert in Web development. Focused on scalable web solutions and learning.',
  },
  {
    name: 'Amit Gupta',
    domain: 'M.Tech in AI, IISc Bangalore',
    image: '/images/newgraduate3.png',
    description: 'Committed to AI-driven solutions. Specializing in ML and DL algorithms.',
  },
  {
    name: 'Priya Desai',
    domain: 'MCA, NIT Trichy',
    image: '/images/newgraduate4.png',
    description: 'Experienced in Web development. Focused on community building.',
  },
  {
    name: 'Aditya Verma',
    domain: 'B.Sc in CS, University of Mumbai',
    image: '/images/newgraduate5.png',
    description: 'Strong background in data structures and algorithms. Enjoys coding challenges.',
  },
]

const GraduateScroll = () => {
  return (
    <div className='relative lg:pl-16'>
      <div className='flex flex-row items-center overflow-x-auto scrollbar-hide gap-6'>
        {graduates.map((item, index) => (
          <div
            key={index}
            className='flex flex-row flex-shrink-0 gap-4 bg-white rounded-2xl w-[400px] md:w-[600px] px-4 relative overflow-hidden'
          >
            {/* Set equal height for the flex card */}
            <div className='relative w-[300px] md:w-[400px] h-[350px]'> {/* Adjusted height */}
              <Image
                src={item.image}
                alt={item.name}
                width={400} // Fixed width
                height={250} // Fixed height
                className='w-full h-full object-cover rounded-xl'
              />
            </div>
            <div className='flex flex-col md:gap-4 py-4 h-full'>
              <Image
                src='/images/quote.png'
                alt='quote'
                width={60}
                height={60}
                className='w-8 h-8 md:w-15 md:h-15'
              />
              <h1 className='text-black text-[18px] md:text-xl font-bold'>
                Empowering Graduates to Thrive and Innovate
              </h1>
              <p className='text-black'>{item.description}</p>
              <div className='mt-auto'> {/* This ensures the text area takes up remaining space */}
                <h2 className='text-black font-bold'>{item.name}</h2>
                <p className='text-black'>{item.domain}</p>
              </div>
              <br />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GraduateScroll
