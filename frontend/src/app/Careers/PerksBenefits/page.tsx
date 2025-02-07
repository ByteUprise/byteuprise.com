"use client";
import React from "react";
import Image from 'next/image'
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";




export default function Perks() {
 
  return (
    <main className="bg-black text-white min-h-screen "><br></br>
      {/* Hero Section */}
      <Header />
    
      <section className="grid grid-cols-1 md:grid-cols-2 items-center bg-black text-white p-10 mt-[80px] md:px-32 md:ml-[200px]">
      {/* Left Side: Gray Box (Text Illustration Placeholder) */}
      <div className="md:w-[580px] md:h-[330px] bg-gray-300 rounded-2xl ">
        <p className="text-black font-bold text-4xl text-center mt-[140px]">Illustrations</p>
      </div>

      {/* Right Side: Text Content */}
      <div className=" pl-10 ">
        <h2 className="text-4xl font-bold text-[#8357DA] mt-8 md:mt-0">
          Benefits for the whole<br></br> you
        </h2>
        <p className="text-lg mt-4 ">
          Our benefits support your well-being at work and <br></br>at home, 
          so you can achieve your aspirations <br></br>personally and professionally.
        </p>
      </div>

      
    </section>

    <section className="flex flex-col md:flex-row items-center justify-center bg-black text-white p-10 mx-auto mt-[50px] md:px-32 md:ml-[200px] ml-[40px]">
      {/* Left Text Section */}
      <div className="lg:w-1/2">
        <h1 className="text-4xl font-bold text-[#8357DA]">
          Your financial well-<br></br>being
        </h1>
        <p className="text-lg mt-4">
          Our benefits support your well-being at work and <br></br>at home, so you can
          achieve your aspirations <br></br>personally and professionally.
        </p>
      </div>

      {/* Right Image Section */}
      <div className="lg:w-1/2 mt-6 lg:mt-0 flex ">
        <Image
          src="/benefitsImage1.png"
          alt="Financial Well-being"
          width={450}
          height={300}
          className=""
        />
      </div>
    </section>


<section className="md:px-32 md:ml-[200px] ml-[50px]">
   <h1 className="text-[#8357DA] font-bold  text-5xl mt-[80px]">Your time off</h1> 

   <div className="flex flex-col lg:flex-row items-center justify-center gap-16  bg-black text-white p-10 mx-auto  mt-[60px]">
      {/* PTO Section */}
      <div className="lg:w-1/2 pr-5 ">
      <Image
          src="/benefitsImage2.png"
          alt="Financial Well-being"
          width={70}
          height={60}
          className="rounded-lg shadow-lg ml-[100px]"
        />
        <h1 className="text-4xl font-bold text-[#8357DA] mt-[10px] ml-[30px] md:ml-0">Paid time off (PTO)</h1>
        <p className="text-lg mt-4">
          Our benefits support your well-being at work and<br></br> at home, so you can
          achieve your aspirations<br></br> personally and professionally.
        </p>
      </div>

      {/* Holidays Section */}
      <div className="lg:w-1/2 pl-5">
      <Image
          src="/benefitsImage3.png"
          alt="Financial Well-being"
          width={70}
          height={60}
          className="rounded-lg shadow-lg ml-[30px]"
        />
        <h1 className="text-4xl font-bold text-[#8357DA] mt-[10px]">Holidays</h1>
        <p className="text-lg mt-4">
          Our benefits support your well-being at work and <br></br>at home, so you can
          achieve your aspirations <br></br>personally and professionally.
        </p>
      </div>
    </div>

    </section>


    <section className="md:px-32 md:ml-[200px] ml-[50px]">
   <h1 className="text-[#8357DA]  text-5xl mt-[80px]">Stay connected</h1> 

   <div className="flex flex-col lg:flex-row gap-16 bg-black text-white p-10 mx-auto  mt-[60px]">
      {/* PTO Section */}
      <div className="lg:w-1/2 pr-5 ml-[25px] md:ml-0">
      <Image
          src="/benefitsJoin.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg ml-[25px]"
        />
        <h1 className="text-4xl font-bold text-[#8357DA] mt-[10px]">Join Us</h1>
        <p className="text-lg mt-4">
          Our benefits support your well-<br></br>being at work and at home, so you<br></br> can
          achieve your aspirations<br></br> personally and professionally.
        </p>
      <p className="text-[#8357DA] mt-4 ">More →</p>

      </div>

      {/* Holidays Section */}
      <div className="lg:w-1/2 pl-5">
      <Image
          src="/benefitsStay.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg ml-[30px]"
        />
        <h1 className="text-4xl font-bold text-[#8357DA] mt-[10px]">Stay in touch</h1>
        <p className="text-lg mt-4">
          Our benefits support your well-<br></br>being at work and at home, so you<br></br> can
          achieve your aspirations <br></br>personally and professionally.
        </p>
        <p className="text-[#8357DA] mt-4">More →</p>
      </div>

      {/* PTO Section */}
      <div className="lg:w-1/2 pr-5 ml-[25px] md:ml-0">
      <Image
          src="/benefitsGetJob.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg ml-[30px]"
        />
        <h1 className="text-4xl font-bold text-[#8357DA] mt-[10px]">Get job alert</h1>
        <p className="text-lg mt-4">
          Our benefits support your well-<br></br>being at work and at home, so you <br></br>can
          achieve your aspirations<br></br> personally and professionally.
        </p>
        <p className="text-[#8357DA] mt-4">More →</p>
      </div>
    </div>

    </section>
 <br></br> <br></br> <br></br>
     {/* Footer */}
      <Footer />
     </main>
 );
}


