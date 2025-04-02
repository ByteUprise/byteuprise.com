import React from 'react'
import '../styles/marquee.css';
import Image from 'next/image';
interface Logo {
    name: string;
    color: string;
    image: string;
  }
  
  const LOGOS: Logo[] = [
    { name: 'TCS', color: '#4285F4', image: "/TCS.png" },
    { name: 'Infosys', color: '#7D00FF', image: "/Infodys.png"},
    { name: 'Wipro', color: '#4285F4', image: "/wipro.png" },
    { name: 'Tech Mahindra', color: '#4285F4', image: "/tech mahindra.png" },
  
   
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
                 width={40}
                 height={40}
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