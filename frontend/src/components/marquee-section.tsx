import React from 'react'
import '../styles/marquee.css';
import Image from 'next/image';
interface Logo {
    name: string;
    color: string;
   
  }
  
  const LOGOS: Logo[] = [
    { name: 'TCS', color: '#4285F4' },
    { name: 'Infosys', color: '#7D00FF'},
    { name: 'Wipro', color: '#4285F4' },
    { name: 'Tech Mahindra', color: '#4285F4'},
    { name: 'Deloitte ', color: '#4285F4' },  
    { name: 'Accenture', color: '#4285F4' },
    { name: 'HCL Technologies', color: '#4285F4' },
  
  
   
  ];
const MarqueeSection = () => {
    const logos = [...LOGOS, ...LOGOS];
  return (
    <div className="my-marquee-container ">
      <div className="my-marquee-content">
        <div className="my-marquee-animate">
          {logos.map((logo, idx) => (
            <div key={idx} className="my-marquee1-item flex flex-col  gap-[1px]">
              
              <span className="text-gray-300 text-xl font-bold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MarqueeSection