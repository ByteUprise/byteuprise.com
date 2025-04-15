"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const Empowering: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const toggleInfo = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const points = [
    { title: "ERP Solution: Streamline Your Business Operations", info: "Details about ERP Solution", link: "#" },
    { title: "Customer Support (Coming Soon): Revolutionizing Customer Interaction", info: "Details about Customer Support", link: "#" },
    { title: "AI Solutions (Coming Soon): Unlock the Power of Artificial Intelligence", info: "Details about AI Solutions", link: "#" },
    { title: "Ride Sharing", info: "Details about Ride Sharing", link: "#" },
    { title: "MedBot", info: "Details about MedBot", link: "#" },
    { title: "More", info: "Details about More", link: "#" },
  ];

  const images = [
    "/images/1.png",
    "/images/1.png",
    "/images/1.png",
    "/images/1.png",
    "/images/1.png",
   
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-black text-white py-8 px-[20px] md:px-[105px]">
      <h1 className="lg:text-[60px] md:text-[50px] text-[32px] font-bold mb-6 text-center">Empowering Businesses With ByteUprise Innovation</h1>
      <p className="mb-8 text-center  text-[16px]  max-w-2xl mx-auto">
        Discover our cutting-edge solutions designed to streamline operations, enhance customer experiences, and drive growth. 
        From ERP systems to AI-powered support, ByteUprise is your partner in shaping the future of business.
      </p>
      <div className="border border-purple-500 rounded-lg p-12 w-full h-full mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-stretch">
          <div className="w-full md:w-1/2 md:pr-8 mb-8 md:mb-0 flex flex-col justify-between">
            {points.map((point, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between items-center cursor-pointer text-lg" onClick={() => toggleInfo(index)}>
                  <span className="flex-1">{point.title}</span>
                  <span className="ml-2">+</span>
                </div>
                {activeIndex === index && (
                  <div className="mt-2 text-base">
                    <p>{point.info}</p>
                    <a href={point.link} className="text-blue-500">Learn more</a>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="w-full md:w-1/2 md:pl-8 flex items-center">
            <div className="relative w-full h-full overflow-hidden">
              {images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Slide ${index + 1}`}
                  className={`absolute w-full h-full object-contain transition-opacity duration-1000 ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
                  width={24}
                  height={24}
                />

              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Empowering;