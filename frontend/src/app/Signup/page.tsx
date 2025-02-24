import React from 'react'

import Image from 'next/image';
import Header from '@/components/Header/Header';

export default function Signup() {
  return (
    <div className='text-white'>
    <Header/>
    <div className="min-h-screen  bg-black text-white flex justify-center px-[20px]" style={{
      backgroundImage: "url('/images/Property 1=Variant2.png')",
      
    }}>
      <div className="grid grid-cols-1 md:grid-cols-2 mt-20 ">
        {/* Testimonial Cards */}
        <div className=" hidden md:block space-y-4 h-[749px]">
          {['Lana Bernier', 'Mr. Van Hartmann', 'Philip Dechow'].map((name, index) => (
            <div key={index} className="bg-gradient-to-br from-[#8C52FF4A] to-[#8C52FF4A] p-4 rounded-2xl shadow-lg w-[515px] h-[180px]">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-2 overflow-hidden">
                  <Image src="/stud4.jpeg" alt="Avatar" width={40} height={40} />
                </div>
                <div>
                  <h4 className="font-bold">{name}</h4>
                  <p className="text-sm text-gray-300">web developer</p>
                </div>
              </div>
              <p className="text-sm text-gray-200 ml-6 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <p className="text-sm text-gray-400">⭐ ⭐ ⭐ ⭐ ⭐</p>
            </div>
          ))}
        </div>


        <div className="bg-white text-black rounded-r-2xl p-[20px] md:px-[100px] md:pt-[40px] shadow-lg md:w-[620px] h-[550px] md:h-[630px]">
                  <h2 className="text-2xl font-bold mb-4">Sign Up Now</h2>
                  <form className="space-y-4">
                    <div>
                  <label htmlFor='name'>Full Name</label>
                  <input type="email" name='name' className="w-full p-2 border rounded-md" />
                  </div>
                  <div>
                    <label htmlFor='email'>Email</label>
                    <input type="email" name='email' className="w-full p-2 border rounded-md" />
                    </div>
                    <div>
                    <label htmlFor='email'>Password</label>
                    <input type="password" name='password' className="w-full p-2 border rounded-md" />
                    </div>
                    <p className='text-[14px]'>Use 8 or more characters with a mix of letters, numbers & symbols</p>
                    <div className="flex items-center mt-[32px]">
                      <input type="checkbox" id="terms" className="mr-2" />
                      <label htmlFor="terms" className="text-sm">By creating an account, I agree to our <a href="#" className="text-blue-500">Terms of Use</a> and <a href="#" className="text-blue-500">Privacy Policy</a>.</label>
                    </div>
                    <div className='flex items-center gap-2 md:pb-20'>
                    <button type="submit" className="bg-purple-600 text-white px-[50px] rounded-full md:h-[40px]">Sign Up</button>
                    <p className='text-[16px]'>Already have an account?<a href='/SignIn'><u>Login</u></a></p>
                    </div>
                    <button type="button" className="w-full border p-2 rounded-md flex items-center justify-center ">
                      <Image src="/googlelogo.png" alt="Google" width={20} height={20} className="mr-2" />
                      Continue with Google
                    </button>
                  </form>
                </div>
              
      </div>
    </div>
 </div>
  );
}