import React from 'react';
import '../styles/marquee.css';
import Image from 'next/image';
interface Graduate {
  name: string;
  profession: string;
  description: string;
  image: string;
}
interface Graduate1 {
  name: string;
  profession: string;
  description: string;
  image: string;
}

const Graduates: Graduate[] = [
  {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. ',
    image: '/images/graduate.png'
  }, {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. ',
    image: '/images/graduate.png'
  },
  {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
    image: '/images/graduate.png'
  }, {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. ',
    image: '/images/graduate.png'
  }
];
const Graduates1: Graduate1[] = [
  {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. .',
    image: '/images/graduate.png'
  },
  {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. ',
    image: '/images/graduate.png'
  },
  {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
    image: '/images/graduate.png'
  }, {
    name: 'kiran kumar',
    profession: 'Founder of folcunX',
    description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. ',
    image: '/images/graduate.png'
  }
];
const GraduateScroll = () => {
  const graduates = [...Graduates, ...Graduates];
  const graduates1 = [...Graduates1, ...Graduates1]; // Duplicate the list of logos for seamless looping.

  return (
    <div className='flex flex-col gap-6 '>
      <div className="relative overflow-hidden">
        <div className="my-marquee-content">
          <div className="my-marquee-animate gap-2 md:gap-6 ">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex flex-row gap-2 bg-indigo-900 rounded-2xl h-[120px] ">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col md:px-4 pt-4'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white pr-20'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <div className="relative overflow-hidden pl-12">
        <div className="my-marquee-content">
          <div className="my-marquee-animate middle gap-2 md:gap-6"> {/* Middle marquee scrolling left to right */}
            {graduates1.map((item, idx) => (
              <div key={idx} className="flex flex-row gap-2 bg-indigo-900 rounded-2xl h-[120px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col md:px-4 pt-4'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white pr-20'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <div className="relative overflow-hidden pr-8">
        <div className="my-marquee-content">
          <div className="my-marquee-animate gap-2 md:gap-4">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex flex-row gap-2 bg-indigo-900 rounded-2xl h-[120px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col md:px-4 pt-4'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white pr-20'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraduateScroll;
