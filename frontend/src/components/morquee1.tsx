import React from 'react'
import '../styles/marquee.css';
import Image from 'next/image';
interface Logo {
    name: string;
    color: string;
    image: string;
  }
  
  const LOGOS: Logo[] = [
    { name: 'Google', color: '#4285F4', image: "/google.jpeg" },
    { name: 'Logoism', color: '#7D00FF', image: "/ipsum1.jpeg"},
    { name: 'Twitter', color: '#4285F4', image: "/twitter.jpeg" },
    { name: 'Google', color: '#4285F4', image: "/google.jpeg" },
    { name: 'Logoism', color: '#7D00FF', image: "/ipsum1.jpeg"},
    { name: 'Twitter', color: '#4285F4', image: "/twitter.jpeg" },
  
   
  ];
const Morquee1 = () => {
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
                width={55}
                height={55}
              />
              <span className="text-gray-300  text-xl font-bold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Morquee1