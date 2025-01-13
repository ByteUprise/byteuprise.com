'use client'

import React from 'react';
import Image from 'next/image';
import { useState } from 'react';

const Future: React.FC = () => {

  const [hovered, setHovered] = useState(false);

  return (
    <div className=" pl-12 bg-black max-w-[2000px] m-[80px] my-20 p-10 bg-black text-white rounded-2xl border-[1.5px] border-[#8C52FF]">
      <h1 className="text-center text-4xl mb-10 font-bold">Shaping the Future of Business</h1>
      
      <div className=" flex items-center bg-[#111] bg-black rounded-2xl overflow-hidden mb-10">
      <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={hovered ? '/images/hover_image.png' : '/images/glass_man.png'}
        alt="Main Story"
        width={700}
        height={450}
        className="rounded-l-2xl object-cover transition-opacity duration-300"
      />
    </div>
        <div className="absolute h-[350px] w-[600px] left-[760px] top-[1058px] pl-8 pt-2 bg-black border-t-2  mr-12 border-[#8C52FF]">
          <h2 className="text-[#8D8D8D] mb-2 font-montserrat text-xl">Stories</h2>
          <h3 className="text-white text-4xl mb-4 font-neue">Empowering Businesses with ByteUprise Innovation</h3>
          <p className="mb-6 text-lg font-roboto">
            Welcome to ByteUprise, your ultimate destination for innovative tech education. At ByteUprise, we’re dedicated to reshaping the learning experience by seamlessly integrating cutting-edge e-learning with practical internships, creating a dynamic environment
          </p>
          <a href="#" className="text-[#8C52FF] font-bold text-lg">Read more →</a>
        </div>
      </div>

      <div className="flex justify-between gap-5">
        {storyData.map((story, index) => (
          <div
            key={index}
            className="relative w-[540px] h-[562px] bg-black rounded-2xl overflow-hidden"
          >
            <div className="absolute w-[540px] h-[300px] left-0 top-0 rounded-2xl overflow-hidden">
              <Image
                src={story.image}
                alt={story.title}
                layout="fill"
                objectFit="cover"
                className="object-cover"
              />
            </div>
            <div className="absolute w-[600px] h-[270px] left-12 top-[238px] bg-black border-l-2 border-[#8C52FF] p-6 flex flex-col items-center gap-4">
              <div className='absolute left-4'>
              <h2 className="text-[#8D8D8D] font-montserrat text-xl">Stories</h2>
              <h3 className="font-neue text-2xl  text-white mb-2 mt-4 ">{story.title}</h3>
              <p className="text-s font-roboto mt-3 mr-[200px] mb-6">{story.description}</p>
              <a href="#" className="text-[#8C52FF] font-bold text-lg">Read more →</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const storyData = [
  {
    image: '/images/hand_man.png',
    title: 'How Did ByteUprise Start?',
    description:
      'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
  {
    image: '/images/ArtStation - Explore.png',
    title: 'Our Industry Focus',
    description:
      'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
  {
    image: '/images/instagram.png',
    title: 'Our Services',
    description:
      'Companies are investing in strategic initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
];

export default Future;
