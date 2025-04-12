import React from 'react';
import '../styles/marquee.css';
import Image from 'next/image';
interface Logo {
  name: string;
  color: string;
  image: string;
}

const LOGOS: Logo[] = [
  { name: 'Next.js', color: '#4285F4', image: '/images/next_js.png' },
  { name: 'React', color: '#7D00FF', image: '/images/react.png' },
  { name: 'Node', color: '#4285F4', image: '/images/node_js.png' },
  { name: 'MongoDB', color: '#1DA1F2', image: '/images/mongodb.png' },
  { name: 'Mysql', color: '#7D00FF', image: '/images/mysql.png' },
  { name: 'HTML5', color: '#4285F4', image: '/images/html.png' },
  { name: 'JavaScript', color: '#4285F4', image: '/images/js.png' },
  { name: 'TypeScript', color: '#4285F4', image: '/images/ts.png' }
 
];

const MarqueeScroll = () => {
  const logos = [...LOGOS, ...LOGOS]; // Duplicate the list of logos for seamless looping.

  return (
    <div className="my-marquee-container">
      <div className="my-marquee-content">
        <div className="my-marquee-animate">
          {logos.map((logo, idx) => (
            <div key={idx} className="my-marquee-item flex flex-col min-w-[100px] h-[100px] text-center p-4">
              <Image
                src={logo.image}
                alt={logo.name}
                className="my-marquee-item-logo font-sm"
                width={40}
                height={40}
              />
              <span className="my-marquee-item-text">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeScroll;
