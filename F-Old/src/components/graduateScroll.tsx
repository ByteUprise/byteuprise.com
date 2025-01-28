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
      name: 'Ravi Kumar',
      profession: 'AI Specialist',
      description: 'Ravi is an AI specialist with extensive experience in machine learning and neural networks.',
      image: '/images/graduate.png'
    },
    {
      name: 'Anjali Mehta',
      profession: 'Cloud Architect',
      description: 'Anjali is a cloud architect who designs scalable and secure cloud infrastructure solutions.',
      image: '/images/graduate.png'
    },
    {
      name: 'Vikram Singh',
      profession: 'Cybersecurity Expert',
      description: 'Vikram is a cybersecurity expert dedicated to protecting systems and data from cyber threats.',
      image: '/images/graduate.png'
    },
    {
      name: 'Neha Gupta',
      profession: 'DevOps Engineer',
      description: 'Neha is a DevOps engineer who streamlines development and operations processes for efficiency.',
      image: '/images/graduate.png'
    }
];
const Graduates1: Graduate1[] = [
    {
      name: 'Amit Sharma',
      profession: 'Web Developer',
      description: 'Amit is a skilled web developer with a passion for creating dynamic and responsive websites.',
      image: '/images/graduate.png'
    },
    {
      name: 'Priya Singh',
      profession: 'Software Engineer',
      description: 'Priya is a talented software engineer with experience in developing scalable applications.',
      image: '/images/graduate.png'
    },
    {
      name: 'Rahul Verma',
      profession: 'Data Scientist',
      description: 'Rahul is a data scientist who excels in analyzing complex data sets and deriving insights.',
      image: '/images/graduate.png'
    },
    {
      name: 'Sneha Patel',
      profession: 'UI/UX Designer',
      description: 'Sneha is a creative UI/UX designer with a knack for designing user-friendly interfaces.',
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
              <div key={idx} className="flex flex-row gap-2 bg-[rgb(140,82,255)] rounded-2xl h-[120px] ">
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
              <div key={idx} className="flex flex-row gap-2 bg-[rgb(140,82,255)] rounded-2xl h-[120px]">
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
              <div key={idx} className="flex flex-row gap-2 bg-[rgb(140,82,255)] rounded-2xl h-[120px]">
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
