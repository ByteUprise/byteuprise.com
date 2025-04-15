"use client";
import React from "react";
import Image from 'next/image'
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";




export default function Perks() {
 
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <Header />
    
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-black text-white  mt-[80px] md:px-[105px] px-[20px] py-[10px] ">
      {/* Left Side: Gray Box (Text Illustration Placeholder) */}
      <div className="md:w-[100%] md:h-[400px] bg-gray-300 rounded-2xl  h-[300px] w-[100%] ">
        <p className="text-black font-bold lg:text-4xl text-center mt-[140px] text-[32px] ">Illustrations</p>
      </div>

      {/* Right Side: Text Content */}
      <div className="md:w-[100%]  ">
        <h2 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold text-[#8357DA] mt-8 md:mt-0 lg:pl-8 text-center lg:text-start">
          Benefits for the whole<br></br> you
        </h2>
        <p className=" mt-8 md:pl-8 text-center lg:text-start ">
        We offer comprehensive benefits that support your health, financial security, and work-life balance.
        </p>
      </div>

      
    </section>

    <section className="flex flex-col md:flex-row items-center justify-center bg-black text-white p-10 mx-auto mt-[50px] md:px-20 ">
      {/* Left Text Section */}
      <div className="lg:w-1/2">
        <h1 className="lg:text-5xl text-[32px] font-bold text-[#8357DA] md:w-[550px]  text-center lg:text-start md:pl-[4rem] md:pr-[4rem] lg:p-0">
          Your financial well-<br></br>being
        </h1>
        <p className="lg:text-2xl text-[16px] mt-8  text-center md:text-start md:pl-[4rem] md:pr-[4rem] lg:p-0 ">
        We enhance your financial wellness by providing you with benefits that enable you to get organized, deposit money, and safeguard your data at the workplace and beyond the office.
        </p>
      </div>

      {/* Right Image Section */}
      <div className="lg:w-1/2 mt-10 lg:mt-0 flex lg:pl-20  ">
        <Image
          src="/benefitsImage1.png"
          alt="Financial Well-being"
          width={450}
          height={300}
          className=""
        />
      </div>
    </section>


<section className="px-[20px] md:px-[105px]">
   <h1 className="text-[#8357DA] font-bold  lg:text-[60px] md:text-[50px] text-[32px] mt-[80px] text-center lg:text-start">Your time off</h1> 

   <div className="flex flex-col lg:flex-row items-center  justify-center gap-16  bg-black text-white mx-auto  mt-[60px]">
      {/* PTO Section */}
      <div className="lg:w-1/2 pr-5">
      <div className="flex justify-center mb-10 lg:justify-start md:justify-start">
      <Image
          src="/benefitsImage2.png"
          alt="Financial Well-being"
          width={70}
          height={60}
          className="rounded-lg shadow-lg "
        />
        </div>
        <h1 className="lg:text-4xl text-[32px] font-bold text-[#8357DA] mt-[10px] ml-[30px] md:ml-0 text-center lg:text-start">Paid time off (PTO)</h1>
        <p className="lg:text-xl text-[16px] mt-4 text-center lg:text-start">
        We offer flexible paid time off to help you recharge, spend time with loved ones, and focus on what matters most. Prioritizing your well-being both at work and at home ensures you stay productive, motivated, and fulfilled.
        </p>
      </div>

      {/* Holidays Section */}
      <div className="lg:w-1/2 md:pl-5">
      <div className="flex justify-center mb-10 lg:justify-start md:justify-start">
      <Image
          src="/benefitsImage3.png"
          alt="Financial Well-being"
          width={70}
          height={60}
          className="rounded-lg shadow-lg"
        />
        </div>
        <h1 className="lg:text-4xl text-[32px] font-bold text-[#8357DA] mt-[10px] text-center lg:text-start">Holidays</h1>
        <p className="lg:text-xl text-[16px] mt-4 text-center lg:text-start">
        Our holiday benefits help you recharge, spend time with loved ones, and maintain a healthy work-life balance for personal and professional growth.
        </p>
      </div>
    </div>

    </section>


    <section className="px-[20px] md:px-[105px] ">
   <h1 className="text-[#8357DA]  lg:text-[60px] md:text-[50px] text-[32px] mt-[80px] text-center lg:text-start">Stay connected</h1> 

   <div className="flex flex-col md:flex-row gap-16 bg-black text-white p-10 mx-auto  mt-[60px]">
      {/* PTO Section */}
      <div className="lg:w-1/2 md:pr-5 md:ml-[25px] md:ml-0">
      <div className="flex justify-center mb-10 lg:mb-0  ">
        <div className="flex justify-center mt-4 lg:mt-0 lg:justify-start md:justify-start">
      <Image
          src="/benefitsJoin.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg"
        />
        </div>
        </div>
        <h1 className="lg:text-4xl text-[32px] font-bold text-[#8357DA] mt-[10px] text-center lg:text-start lg:mt-8">Join Us</h1>
        <p className="lg:text-xl  text-[16px] mt-4 lg:mt-0 text-center lg:text-start">
          Our benefits support your wellbeing at work and at home, so you can
          achieve your aspirations personally and professionally.
        </p>
      <p className="text-[#8357DA] mt-4 text-center lg:text-start text-[16px]">More →</p>

      </div>

      {/* Holidays Section */}
      <div className="lg:w-1/2 md:pl-5">
      <div className="flex justify-center mb-10 lg:justify-start md:justify-start">
      <Image
          src="/benefitsStay.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg md:ml-[30px]"
        />
        </div>
        <h1 className="lg:text-4xl text-[32px] font-bold text-[#8357DA] mt-[10px] text-center lg:text-start">Stay in touch</h1>
        <p className="lg:text-xl text-[16px] mt-4 text-center lg:text-start">
          Our benefits support your wellbeing at work and at home, so you can
          achieve your aspirations personally and professionally.
        </p>
        <p className="text-[#8357DA] mt-4 text-center lg:text-start text-[16px]">More →</p>
      </div>

      {/* PTO Section */}
      <div className="lg:w-1/2 md:pr-5 md:ml-[25px] md:ml-0">
      <div className="flex justify-center mb-10 lg:justify-start md:justify-start">
      <Image
          src="/benefitsGetJob.png"
          alt="Financial Well-being"
          width={60}
          height={50}
          className="rounded-lg shadow-lg md:ml-[30px]"
        />
        </div>
        <h1 className="lg:text-4xl  text-[32px] font-bold text-[#8357DA] mt-[10px] text-center lg:text-start">Get job alert</h1>
        <p className="lg:text-xl text-[16px] mt-4 text-center lg:text-start">
          Our benefits support your wellbeing at work and at home, so you can
          achieve your aspirations personally and professionally.
        </p>
        <p className="text-[#8357DA] mt-4 text-center lg:text-start text-[16px]">More →</p>
      </div>
    </div>

    </section>
 <br></br> <br></br> <br></br>
     {/* Footer */}
      <Footer />
     </main>
 );
}


