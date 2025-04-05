import React from 'react'
import Image from 'next/image'

const interns = [
  {
    name: 'ARVIND KUMAR',
    domain: 'Frontend Developer',
    image: '/images/intern3.png',
    testimonial:
      'Interning at ByteUprise was an amazing journey. I had the opportunity to work on cutting-edge technologies and learn from some of the brightest minds in the industry.',
  },
  {
    name: 'POOJA CHOPRA',
    domain: 'UI/UX Designer',
    image: '/images/intern4.png',
    testimonial:
      'Working as an intern at ByteUprise was an incredible learning experience! The supportive team and real-world projects helped me grow both professionally and personally.',
  },
  {
    name: 'RITA SHARMA',
    domain: 'Backend Developer',
    image: '/images/intern5.png',
    testimonial:
      'As a backend development intern at ByteUprise, I worked on exciting projects that challenged my skills and helped me grow. The mentorship I received was phenomenal.',
  },
  {
    name: 'MANISH SINGH',
    domain: 'Mobile App Developer',
    image: '/images/intern3.png',
    testimonial:
      'ByteUprise gave me the chance to work on mobile development projects that enhanced my skills. The team support and learning atmosphere were outstanding.',
  },
  {
    name: 'PRIYA GUPTA',
    domain: 'Data Scientist',
    image: '/images/intern4.png',
    testimonial:
      'My internship in Data Science was filled with learning opportunities—from machine learning models to real-time data processing. Highly recommended!',
  },
  {
    name: 'SUMIT VERMA',
    domain: 'DevOps Engineer',
    image: '/images/intern5.png',
    testimonial:
      'ByteUprise gave me hands-on experience with cloud tools and deployment pipelines. It was an ideal launchpad into DevOps.',
  },
]

const Interns = () => {
  return (
    <div className='relative lg:pl-16'>
      <div className='flex flex-row items-center overflow-x-auto scrollbar-hide gap-6'>
        {interns.map((item, index) => (
          <div
            key={index}
            className='flex flex-row flex-shrink-0 gap-4 bg-white rounded-2xl w-[400px] md:w-[600px] px-4 relative overflow-hidden'
          >
            <Image
              src={item.image}
              alt='intern'
              width={200}
              height={70}
              className='w-40 md:w-50 md:h-17 md:px-6 relative md:top-[40px]'
            />
            <div className='flex flex-col md:gap-4 py-4'>
              <Image
                src='/images/quote.png'
                alt='quote'
                width={60}
                height={60}
                className='w-8 h-8 md:w-15 md:h-15'
              />
              <h1 className='text-black text-[18px] md:text-xl font-bold'>
                Empowering Interns to Thrive and Innovate at ByteUprise
              </h1>
              <p className='text-black'>{item.testimonial}</p>
              <div>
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

export default Interns
