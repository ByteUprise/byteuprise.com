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
    { name: 'Infosys', color: '#7D00FF', image: "/Infosys.png"},
    { name: 'Wipro', color: '#4285F4', image: "/wipro.png" },
    { name: 'Tech Mahindra', color: '#4285F4', image: "/tech mahindra.png" },
  
  
   
  ];
const Morquee1 = () => {
    const logos = [...LOGOS, ...LOGOS];
  return (
    <div className="my-marquee-container ">
      <div className="my-marquee-content">
        <div className="my-marquee-animate">
          {logos.map((logo, idx) => (
            <div key={idx} className="my-marquee1-item flex flex-col gap-2">
              <Image
                src={logo.image}
                alt={logo.name}
                width={50}
                height={56}
              className='w-[49.44px] h-[55.37px]'/>
              <span className="text-[#A4B3C3]  text-[24.72px] text- font-bold">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Morquee1