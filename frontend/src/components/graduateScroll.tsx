import React from 'react';
import '../styles/graduatemorquee.css';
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
    description: 'Pain itself, sit with love, pure from faults. ',
    image: '/images/newgraduate.png'
  }, 
  {
    name: 'Ravi Sharma',
    profession: 'CEO of TechInnovate',
    description: 'Innovation is the key to progress, embrace challenges and grow.',
    image: '/images/newgraduate1.png'
  },
  {
    name: 'Neha Patel',
    profession: 'Lead Developer at CodeCraft',
    description: 'Code is art, and every line tells a story of creativity and passion.',
    image: '/images/newgraduate2.png'
  }, 
  {
    name: 'Amit Gupta',
    profession: 'Founder of GreenTech Solutions',
    description: 'Sustainability is the future, and change begins with the first step.',
    image: '/images/newgraduate3.png'
  }
];
const Graduates1: Graduate1[] = [
  {
    name: '',
    profession: 'Founder of folcunX',
    description: 'Pain itself, sit with love, pure from faults.',
    image: '/images/newgraduate.png'
  },
  {
    name: 'Ravi Sharma',
    profession: 'CEO of TechInnovate',
    description: 'Innovation is the key to progress, embrace challenges and grow.',
    image: '/images/newgraduate1.png'
  },
  {
    name: 'Neha Patel',
    profession: 'Lead Developer at CodeCraft',
    description: 'Code is art, and every line tells a story of creativity and passion.',
    image: '/images/newgraduate2.png'
  }, {
    name: 'Amit Gupta',
    profession: 'Founder of GreenTech Solutions',
    description: 'Sustainability is the future, and change begins with the first step.',
    image: '/images/newgraduate3.png'
  }
];
const GraduateScroll = () => {
  const graduates = [...Graduates, ...Graduates];
  const graduates1 = [...Graduates1, ...Graduates1]; // Duplicate the list of logos for seamless looping.

  return (
    <div className='flex flex-row md:flex-col gap-2 md:gap-6'>
      <div className="hidden md:block relative overflow-hidden">
        <div className="my-marquee-content">
          <div className="my-marquee-animate gap-2 md:gap-6">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex  gap-2 bg-[#8C52FF] w-[432px] rounded-2xl h-[154px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col md:px-4'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4'>
                  <p className='text-white'>Pain itself, sit with love, pure from faults. <br/> Elite in advertising. Our work itself is easy, <br/>unknown.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <div className=" hidden md:block relative overflow-hidden pl-12">
        <div className="my-marquee-content">
          <div className="my-marquee-animate middle gap-2 md:gap-6"> {/* Middle marquee scrolling left to right */}
            {graduates1.map((item, idx) => (
              <div key={idx} className="flex flex-row gap-2  bg-[#8C52FF] rounded-2xl w-[432px] h-[154px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col  h-[154px]'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4'>
                  <p className='text-white'>Pain itself, sit with love, pure from faults. <br/> Elite in advertising. Our work itself is easy, <br/>unknown.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <div className="hidden md:block relative overflow-hidden pr-8">
        <div className="my-marquee-content">
          <div className="my-marquee-animate gap-2 md:gap-4">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex flex-row gap-2  bg-[#8C52FF] rounded-2xl w-[432px] h-[154px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={70}
                ></Image>
                <div className='flex flex-col md:px-4'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4'>
                  <p className='text-white'>Pain itself, sit with love, pure from faults. <br/> Elite in advertising. Our work itself is easy, <br/>unknown.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='block md:hidden relative overflow-hidden'>
        <div className='h-[430px]'>
        <div className="my-marquee-animateS middle gap-2 md:gap-4">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-2  bg-[#8C52FF] rounded-2xl  h-[310.02px]">
                <Image
                  src={'/graduate1.png'}
                  alt={item.name}
                  width={160}
                  height={140}
                 className='w-full'></Image>
                <div className='flex flex-col items-center justify-center gap-2'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white text-center items-center'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='block md:hidden relative overflow-hidden'>
        <div className='h-[430px]'>
        <div className="my-marquee-animateS gap-2 md:gap-4">
            {graduates.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-2  bg-[#8C52FF] rounded-2xl  h-[310.02px]">
                <Image
                  src={'/graduate2.png'}
                  alt={item.name}
                  width={160}
                  height={140}
                className='w-full'></Image>
                <div className='flex flex-col items-center gap-2'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white text-center items-center'>{item.description}</p>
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
