'use client';

import React from 'react';
import Image from 'next/image';

const Benefits = () => {
  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white px-4">
      <div className="mb-8">
        <button className="bg-transparent border border-gray-700 rounded-full px-6 py-2 text-lg">
          Benefits
        </button>
      </div>
      <h1 className="text-3xl md:text-5xl font-bold mb-12 text-center">
        Experience the key benefits
      </h1>

      <div className="flex flex-col md:h-[355px] md:flex-row space-y-2 md:space-y-0 m-4 md:space-x-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex flex-col justify-center items-center p-6 md:p-10 gap-6 w-full bg-gradient-to-br from-black via-black to-purple-950  hover:bg-gradient-to-br hover:from-black hover:via-black hover:to-purple-800  rounded-3xl border border-gray-600 transition-all duration-300"
          >
            <div className="flex flex-col  items-start gap-12 w-full">
              <div className=" w-10 h-10 border-2 border-zinc-800 text-black p-2 rounded-full flex items-center justify-center">
                <Image
                  src="/images/FindUserMale.png"
                  alt="Icon"
                  width={34}
                  height={4}
                />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold">Real - Time Update</h2>
              <p className="text-m md:text-base">
                With framer template, you can easily get more user data from your
                website and app.
              </p>
            </div>
          </div>
        ))}
      </div>


    </div>
  );
};

export default Benefits;