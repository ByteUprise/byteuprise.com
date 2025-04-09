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
    description: 'Dedicated to merging technology and <br/>design. Passionate about UI/UX principles.',
    image: '/images/newgraduate.png'
  },
  {
    name: 'Ravi Sharma',
    profession: 'MBA in TT, IIM Bangalore',
    description: 'Passionate about driving business transfo- <br/>rmations. Focused on leveraging AI&ML.',
    image: '/images/newgraduate1.png'
  },
  {
    name: 'Neha Patel',
    profession: 'B.Tech in CS, IIT Delhi',
    description: 'Expert in Web development.Focused on <br/>scalable web solutions and  learning.',
    image: '/images/newgraduate2.png'
  },
  {
    name: 'Amit Gupta',
    profession: 'M.Tech in AI, IISc Bangalore',
    description: 'Committed to AI-driven solutions. Specializing in <br/>ML and DL algorithms.',
    image: '/images/newgraduate3.png'
  },
  {
    name: 'Priya Desai',
    profession: 'MCA, NIT Trichy',
    description: ' Experienced in the Web development.<br/> Focused on the community building.<br/>    ',
    image: '/images/newgraduate4.png'
  },
  {
    name: 'Aditya Verma',
    profession: 'B.Sc in CS, University of Mumbai',
    description: 'Strong background in data structures and<br/> algorithms.Enjoys coding challenges.<br/>   .',
    image: '/images/newgraduate5.png'
  },
  {
    name: 'Simran Kaur',
    profession: 'B.Des in Communication Design, NID',
    description: 'Focused on building visual experiences.<br/> Passionate about blending art and tech.',
    image: '/images/newgraduate6.png'
  },
  {
    name: 'Harsh Mehta',
    profession: 'PGDM, ISB Hyderabad',
    description: 'Bridging gap between business & techno-<br/>logy. Interested in product management.',
    image: '/images/newgraduate7.png'
  },
  {
    name: 'Anjali Nair',
    profession: 'B.Tech in ECE, VIT Vellore',
    description: 'Robotics enthusiast integrating embedded <br/>systems with AI solve realworld problems.',
    image: '/images/newgraduate8.png'
  },
  {
    name: 'Rohit Sinha',
    profession: 'M.Tech in Cybersecurity, IIT Kanpur',
    description: 'Focused on ethical hacking & security.<br/>Contributor opensource cybersecurity.',
    image: '/images/newgraduate9.png'
  },
  {
    name: 'Meera Joshi',
    profession: 'MBA in Marketing, FMS Delhi',
    description: 'Driven by customer insight & dataled <br/>storytelling.Explores intersection of tech.',
    image: '/images/newgraduate10.png'
  },
  {
    name: 'Abhinav Rao',
    profession: 'BCA, Christ University',
    description: 'Building scalable backend systems. Skilled<br/> Node.js,MongoDB, & AWS technologies.',
    image: '/images/newgraduate11.png'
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
  const upperGraduates = shuffledGraduates.slice(0, 4);
  const middleGraduates = shuffledGraduates.slice(4, 8);
  const lowerGraduates = shuffledGraduates.slice(8, 12);

  const renderCard = (item: Graduate, idx: number) => (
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
  );

  return (
    <div className='flex flex-col gap-4 md:gap-6'>
      {/* Upper Section */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate gap-6'>
            {[...upperGraduates, ...upperGraduates].map(renderCard)}
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate middle gap-6'>
            {[...middleGraduates, ...middleGraduates].map(renderCard)}
          </div>
        </div>
      </div>

      {/* Lower Section */}
      <div className='hidden md:block relative overflow-hidden'>
        <div className='my-marquee-content'>
          <div className='my-marquee-animate gap-6'>
            {[...lowerGraduates, ...lowerGraduates].map(renderCard)}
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
