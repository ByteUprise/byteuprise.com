'use client';

import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';

const WebinarPage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Content Section */}
      <div className="w-full flex flex-col items-center text-center px-8 py-12">
        <div className="max-w-5xl">
          <h1 className="text-3xl font-bold mt-24">Digital Marketing Trends - Past Webinar Recording</h1>
          <p className="mt-2 text-gray-400">
            Learn how businesses are leveraging AI, personalization, and omnichannel 
            approaches to stay ahead in the competitive digital landscape.
          </p>
          <p className="mt-2 text-gray-400">
            Click on the "Watch Replay" button to gain valuable insights and stay 
            updated on the future of digital marketing.
          </p>
          <button className="mt-4 px-6 py-2 border border-purple-500 text-purple-400 rounded-md hover:bg-purple-600 hover:text-white transition">
            Watch Replay →
          </button>
        </div>
      </div>

      {/* Image Section with Side Margins */}
      <div className="w-full px-8">
      <div className="relative max-w-5xl mx-auto h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-lg">
          <Image 
            src="/image.jpg" // Ensure the correct path
            alt="Webinar Preview"
            layout="fill"
            objectFit="cover" // Ensures proper aspect ratio
            className="rounded-lg"
          />
          <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-40">
            <div className="bg-white p-4 rounded-full cursor-pointer hover:scale-110 transition">
              <FaPlay className="text-black text-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarPage;









