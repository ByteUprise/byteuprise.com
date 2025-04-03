'use client';

import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';

const WebinarPage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Content Section */}
      <div className="w-full flex flex-col  px-[20px] md:px-[105px] py-12">
        <div className="max-w-5xl flex md:block flex-col">
          <h1 className="text-[32px] md:text-4xl text-center md:text-left font-bold mt-24 mb-6">Digital Marketing Trends - Past Webinar Recording</h1>
          <p className="mt-2 md:text-2xl text-center md:text-left text-gray-400 md:w-[700px]">
            Learn how businesses are leveraging AI, personalization, and omnichannel 
            approaches to stay ahead in the competitive digital landscape.
          </p>
          <p className="mt-4 md:text-2xl text-center md:text-left text-gray-400 md:w-[700px]">
            Click on the &quot;Watch Replay&quot; button to gain valuable insights and stay 
            updated on the future of digital marketing.
          </p>
          <button className="mt-4 mx-auto md:mx-0 px-6 py-2 border border-gray-400 text-[#8C52FF] rounded-full hover:bg-[#8C52FF] hover:text-white transition">
            Watch Replay →
          </button>
        </div>
      </div>

      {/* Image Section with Side Margins */}
      <div className="w-full px-[20px] md:px-[105px]">
      <div className="relative max-w-7xl mx-auto h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-lg">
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









