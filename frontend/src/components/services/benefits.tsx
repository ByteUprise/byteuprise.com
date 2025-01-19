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

      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
<<<<<<< HEAD
            className="flex flex-col justify-center items-center p-6 md:p-10 gap-4 w-full  bg-gradient-to-br from-black via-black to-purple-900 rounded-2xl border border-gray-600"
=======
            className="flex flex-col justify-center items-center p-4 md:p-6 gap-4 w-full md:w-[450px] h-auto md:h-[300px] bg-gradient-to-br from-black via-black to-purple-900 rounded-2xl border border-gray-600"
>>>>>>> 9e5e20115b928523265c36d95255d4706f69b403
          >
            <div className="flex flex-col items-start gap-4 w-full">
              <div className="w-10 h-10 bg-white text-black p-2 rounded-full flex items-center justify-center">
                <Image
                  src="/images/find.png"
                  alt="Icon"
                  width={24}
                  height={24}
                />
              </div>
              <h2 className="text-lg md:text-xl font-semibold">Real - Time Update</h2>
              <p className="text-sm md:text-base">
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