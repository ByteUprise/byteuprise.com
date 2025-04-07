import React, { useMemo } from 'react';
import '../styles/graduatemorquee.css';
import Image from 'next/image';

interface Graduate {
  name: string;
  profession: string;
  description: string;
  image: string;
}

const Graduates: Graduate[] = [
  {
    name: 'Kiran Kumar',
    profession: 'B.E. in IT, BITS Pilani',
    description: 'Dedicated to merging technology and <br/>design for seamless user experiences. <br /> Passionate about UI/UX principles.',
    image: '/images/newgraduate.png'
  },
  {
    name: 'Ravi Sharma',
    profession: 'MBA in TT, IIM Bangalore',
    description: 'Passionate about innovation and driving <br/> tech-based business transformations.<br/>focused on leveraging AI and ML for<br/>business success.',
    image: '/images/newgraduate1.png'
  },
  {
    name: 'Neha Patel',
    profession: 'B.Tech in CS, IIT Delhi',
    description: 'Expert in front-end and back-end <br /> development. Focused on scalable web <br/>solutions and constantly learning new <br/>technologies',
    image: '/images/newgraduate2.png'
  },
  {
    name: 'Amit Gupta',
    profession: 'M.Tech in AI, IISc Bangalore',
    description: 'Committed to sustainability and AI-driven <br/>solutions. Specializing in machine learning <br/> and deep learning algorithms',
    image: '/images/newgraduate3.png'
  }
];

const shuffleArray = (array: Graduate[]) => {
  const shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const GraduateScroll = () => {
  const shuffledGraduates = useMemo(() => shuffleArray(Graduates), []);
  const upperGraduates = shuffledGraduates.slice(0, 2);
  const middleGraduates = shuffledGraduates.slice(2, 4);
  const lowerGraduates = shuffledGraduates.slice(0, 2);

  return (
    <div className='flex flex-col gap-4 md:gap-6'>
      {/* Upper Section */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate gap-6'>
            {[...upperGraduates, ...upperGraduates].map((item, idx) => (
              <div key={idx} className='flex gap-2 bg-[#8C52FF] w-[432px] rounded-2xl overflow-hidden'>
                <Image src={item.image} alt={item.name} width={100} height={70} />
                <div className='flex flex-col md:px-4 h-auto'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4 flex-1'>
                    <p className='text-white' dangerouslySetInnerHTML={{ __html: item.description }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Section (Left to Right, No Gap, Infinite) */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate middle gap-0'>
            {[...middleGraduates, ...middleGraduates].map((item, idx) => (
              <div key={idx} className='flex gap-2 bg-[#8C52FF] w-[432px] rounded-2xl overflow-hidden'>
                <Image src={item.image} alt={item.name} width={100} height={70} />
                <div className='flex flex-col md:px-4 h-auto'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4 flex-1'>
                    <p className='text-white' dangerouslySetInnerHTML={{ __html: item.description }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate gap-6'>
            {[...lowerGraduates, ...lowerGraduates].map((item, idx) => (
              <div key={idx} className='flex gap-2 bg-[#8C52FF] w-[432px] rounded-2xl overflow-hidden'>
                <Image src={item.image} alt={item.name} width={100} height={70} />
                <div className='flex flex-col md:px-4 h-auto'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <div className='mt-4 flex-1'>
                    <p className='text-white' dangerouslySetInnerHTML={{ __html: item.description }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Scroll */}
      <div className='block md:hidden relative overflow-hidden'>
        <div className='h-auto'>
          <div className='my-marquee-animateS middle gap-2 md:gap-4'>
            {[...upperGraduates, ...middleGraduates, ...lowerGraduates].map((item, idx) => (
              <div key={idx} className='flex flex-col gap-2 bg-[#8C52FF] rounded-2xl h-auto overflow-hidden'>
                <Image src={item.image} alt={item.name} width={160} height={140} className='w-full' />
                <div className='flex flex-col items-center justify-center gap-2'>
                  <h1 className='text-white font-bold'>{item.name}</h1>
                  <p className='text-white'>{item.profession}</p>
                  <p className='text-white text-center' dangerouslySetInnerHTML={{ __html: item.description }} />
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
