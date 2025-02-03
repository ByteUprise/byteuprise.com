import React from 'react'
import '../styles/marquee.css';
import Image from 'next/image';
interface Logo {
    name: string;
    color: string;
    image: string;
  }
  
  const LOGOS: Logo[] = [
    { name: 'Google', color: '#4285F4', image: "/Group 12.png" },
    { name: 'Logoism', color: '#7D00FF', image: "/Canvas Student.png"},
    { name: 'Twitter', color: '#4285F4', image: "/TwitterX.png" },
    { name: 'Google', color: '#4285F4', image: "/Group 12.png" },
    { name: 'Logoism', color: '#7D00FF', image: "/Canvas Student.png"},
    { name: 'Twitter', color: '#4285F4', image: "/TwitterX.png" },
  
   
  ];
const MarqueeSection = () => {
    const logos = [...LOGOS, ...LOGOS];
  return (
    <div className="my-marquee-container ">
      <div className="my-marquee-content">
        <div className="my-marquee-animate">
          {logos.map((logo, idx) => (
            <div key={idx} className="my-marquee1-item flex flex-col">
              <Image
                src={logo.image}
                alt={logo.name}
                width={130}
                height={130}
                className=""
              />
              <span className="text-gray-300  text-xl font-bold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MarqueeSection