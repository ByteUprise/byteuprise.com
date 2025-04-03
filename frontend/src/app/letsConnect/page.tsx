"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/solid'; // Correct import path

const ConnectPage: React.FC = () => {
  useEffect(() => {
    // Check if the script is already present
    if (!document.querySelector('script[src="https://asset-tidycal.b-cdn.net/js/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://asset-tidycal.b-cdn.net/js/embed.js';
      script.async = true;
      script.onload = () => {
        // Initialize the TidyCal embed after the script has loaded
        if (window.TidyCal) {
          window.TidyCal.init();
        }
      };
      document.body.appendChild(script);
    } else {
      // If the script is already present, initialize the TidyCal embed
      if (window.TidyCal) {
        window.TidyCal.init();
      }
    }
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black to-gray-800 text-white p-6">
      <Link href="/" className="absolute top-4 left-4 flex items-center justify-center bg-purple-500 text-white p-3 rounded-full hover:bg-purple-600 transition duration-300">
        <ArrowLeftIcon className="h-6 w-6" aria-hidden="true" />
      </Link>
      <div className="bg-black bg-opacity-90 text-white rounded-lg shadow-lg p-8 w-full border border-purple-500">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center" style={{ color: 'rgba(140, 82, 255, 1)' }}>
          Connect with Us
        </h1>
        <p className="text-base md:text-lg mb-8 text-center">
          Schedule a time to connect with us using the calendar below:
        </p>
        <div className="tidycal-embed" data-path="byteuprise"></div>
      </div>
    </div>
  );
};

export default ConnectPage;