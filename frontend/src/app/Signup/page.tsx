import React from 'react'

import Image from 'next/image';
import Header from '@/components/Header/Header';

export default function SignUp() {
  return (
    <div className='text-white'>
      <Header/>
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl p-4">
        {/* Testimonial Cards */}
        <div className="hidden md:block space-y-4">
          {['Lana Bernier', 'Mr. Van Hartmann', 'Philip Dechow'].map((name, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-700 to-purple-900 p-4 rounded-2xl shadow-lg">
              <div className="flex items-center mb-2">
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-2 overflow-hidden">
                  <Image src="/avatar.png" alt="Avatar" width={40} height={40} />
                </div>
                <div>
                  <h4 className="font-bold">{name}</h4>
                  <p className="text-sm text-gray-300">@username</p>
                </div>
              </div>
              <p className="text-sm text-gray-200 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
              <p className="text-sm text-gray-400">⭐ ⭐ ⭐ ⭐ ⭐</p>
            </div>
          ))}
        </div>

        {/* Login Form */}
        <div className="bg-white text-black p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Sign Up Now</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full p-2 border rounded-md" />
            <input type="email" placeholder="Email address" className="w-full p-2 border rounded-md" />
            <input type="password" placeholder="Password" className="w-full p-2 border rounded-md" />
            <div className="flex items-center">
              <input type="checkbox" id="terms" className="mr-2" />
              <label htmlFor="terms" className="text-sm">I agree to the <a href="#" className="text-blue-500">Terms of Use</a> and <a href="#" className="text-blue-500">Privacy Policy</a>.</label>
            </div>
            <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded-md">Login</button>
            <button type="button" className="w-full border p-2 rounded-md flex items-center justify-center">
              <Image src="/google-icon.png" alt="Google" width={20} height={20} className="mr-2" />
              Continue with Google
            </button>
          </form>
        </div>
      </div>
    </div>
 </div>
  );
}