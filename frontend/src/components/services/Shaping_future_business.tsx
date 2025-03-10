'use client'

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const Future: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const storyData = [
    {
      image: '/images/hand_man.png',
      title: 'How Did ByteUprise Start?',
      description:
        'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
    },
    {
      image: '/images/ArtStation - Explore.png',
      title: 'Our Industry Focus',
      description:
        'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
    },
    {
      image: '/images/instagram.png',
      title: 'Our Services',
      description:
        'Companies are investing in strategic initiatives to find, attract, and train young people for the jobs of tomorrow.',
    },
    {
      image: '/images/hand_man.png', // Add your new image path here
      title: 'New Story Title',
      description:
        'Description for the new story card.',
    },
  ];

  // Automatic scroll effect
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let interval: NodeJS.Timeout;

    const startScrolling = () => {
      interval = setInterval(() => {
        if (scrollContainer.scrollLeft + scrollContainer.offsetWidth >= scrollContainer.scrollWidth) {
          // If we reached the end, reset scroll to the start
          scrollContainer.scrollLeft = 0;
        } else {
          scrollContainer.scrollLeft += 1; // Scroll horizontally by 1px
        }
      }, 30); // Adjust the speed of scroll by changing the interval (lower = faster)
    };

    if (isScrolling) {
      startScrolling();
    }

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [isScrolling]); // Effect depends on the `isScrolling` state

  return (
    <div className="pl-12 bg-black max-w-[2000px] m-4 md:m-[80px] my-20 px-[20px] md:px-[105px] py-6 md:py-10 bg-black text-white rounded-3xl border-[1.5px] border-[#8C52FF]">
      <h1 className="text-center text-[32px] md:text-4xl mb-10 font-bold">Shaping the Future of Business</h1>

      <div className="flex flex-col lg:flex-row lg:items-center bg-[#111] bg-black rounded-2xl overflow-hidden mb-10">
        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Image
            src={'/images/glass_man.png'}
            alt="Main Story"
            width={700}
            height={450}
            className={`rounded-l-2xl object-cover transition-transform duration-200 ${hovered ? 'scale-110' : 'scale-100'}`}
            style={{
              transformOrigin: 'center center', // Make sure the image scales from the center
            }}
          />
        </div>
        <div className="lg:absolute w-full md:h-[350px] md:w-[580px] lg:left-[650px] lg:top-[1080px] md:pl-8 pt-2 bg-black border-t-2 md:mr-12 border-[#8C52FF]">
          <h2 className="text-[#8D8D8D] mb-2 font-montserrat text-xl">Stories</h2>
          <h3 className="text-white text-xl md:text-4xl mb-4 font-neue">Boost Your Business with ByteUprise Innovation</h3>
          <p className="mb-6  text-justify text-sm md:text-lg font-roboto">
              Welcome to ByteUprise – your gateway to future-ready tech education! 
              We’re redefining learning by combining cutting-edge online courses with hands-on internships, 
               giving you the perfect balance of knowledge and real-world experience.
                Stay ahead in the tech world with a dynamic, career-focused approach to education.
          </p>
          <a href="#" className="text-[#8C52FF] font-bold text-lg">Read more →</a>
        </div>
      </div>

      {/* Scrollable Stories */}
      <div
        className="flex overflow-x-auto gap-10 scrollbar-hide"
        ref={scrollContainerRef}
        onMouseEnter={() => setIsScrolling(false)} // Stop scrolling on hover
        onMouseLeave={() => setIsScrolling(true)}  // Resume scrolling after hover
      >
        {storyData.map((story, index) => (
          <div
            key={index}
            className="relative w-[500px] h-[562px] bg-black rounded-2xl overflow-hidden flex-shrink-0"
          >
            <div className="absolute w-[540px] h-[320px] left-0 top-0 rounded-2xl overflow-hidden">
              <Image
                src={story.image}
                alt={story.title}
                layout="fill"
                objectFit="cover"
                className="object-cover"
              />
            </div>
            <div className="absolute w-[489px] h-[284px] left-12 top-[258px] bg-black border-l-2 border-[#8C52FF] p-6 flex flex-col items-center gap-4">
              <div className='absolute left-8 top-8'>
                <h2 className="text-[#8D8D8D] font-montserrat text-xl mb-6">Stories</h2>
                <h3 className="font-neue text-3xl text-white mb-2">{story.title}</h3>
                <p className="text-lg font-roboto">{story.description}</p>
              </div>

              <a href="#" className="absolute bottom-0 mb-4 left-8 text-[#8C52FF] font-bold text-lg ">Read more →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Future;

// CSS for hiding the scrollbar
<style jsx global>{`
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  .scrollbar-hide {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
`}</style>
