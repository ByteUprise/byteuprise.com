'use client';

import React from 'react';
import Image from 'next/image';

const Benefits = () => {
  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white px-[20px] md:px-[105px]">
      <div className="mb-8">
        <button className="bg-transparent border border-gray-700 rounded-full px-6 py-2 text-lg">
          Benefits
        </button>
      </div>
      <h1 className="lg:text-[60px] md:text-[50px] text-[32px] font-bold mb-12 text-center">
        Experience the key benefits
      </h1>

      <div className="flex flex-col md:h-[355px] md:flex-row space-y-4 md:space-y-0 my-4 md:space-x-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col justify-center items-center p-6 md:p-10 gap-6 w-full bg-gradient-to-br from-black via-black to-purple-950 hover:bg-gradient-to-br hover:from-black hover:via-black hover:to-purple-800 rounded-3xl border border-gray-600 transition-all duration-300"
          >
            <div className="flex flex-col items-center gap-4 w-full text-center">
              <Image
                src={
                  item === 1
                    ? '/images/experience.png' // Image for item 1
                    : item === 2
                    ? '/images/behavior.png' // Image for item 2
                    : '/images/performance.png' // Image for item 3
                }
                alt="Icon"
                width={60}
                height={60}
                className="w-16 h-16 md:w-24 md:h-24" // Adjust size for responsiveness
              />
              <h2 className="text-lg md:text-xl font-semibold overflow-hidden text-ellipsis whitespace-nowrap">
                {item === 1
                  ? 'Real-Time Data Insights'
                  : item === 2 
                  ? 'User Behavior Tracking'
                  : 'Performance Analytics'}
              </h2>
              <p className="text-sm  text-[16px] md:text-base overflow-hidden text-ellipsis">
                {item === 1
                  ? 'Monitor user activity instantly and make informed decisions with up-to-the-minute updates.'
                  : item === 2
                  ? 'Track user behavior patterns in real-time for better decision-making.'
                  : 'Analyze system performance and user interactions with detailed insights.'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefits;
