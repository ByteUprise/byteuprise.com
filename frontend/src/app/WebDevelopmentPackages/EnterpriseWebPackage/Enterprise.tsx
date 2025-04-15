import React from "react";
import "./style.css";
import Header from "@/components/Header/Header";
import Image from "next/image";
import Link from "next/link"; 

export default function Enterprise() {
  return (
    <main className="bg-black text-white">
      <Header />
      <div>
        <section className="container px-[80px]">
          <div className="flex-item test mt-24">
            <Image src="/images/starter.png" alt="starter-img" className="image md:h-[auto] md:w-[100%]" width={400} height={400} />
          </div>
          <div className="flex-item test1">
            <h1 className="head-1 text-center md:text-left text-[16px] md:text-lg mt-24">
              Home/Websitedevelopment/Enterprise Website Development Package
            </h1>
            <h2 className="head-2 text-center md:text-left text-[16px] md:text-lg">Website development</h2>

            <h3 className="lg:text-left text-center lg:text-[70px] md:text-[60px] text-[40px]">Enterprise Web Package</h3>
            <div className="amt text-center md:text-left">
              <p className="price1">&#8377; 9,999.00.</p>
              <p className="price">&#8377; 7,999.00.</p>
            </div>
            <p className="para text-center md:text-left">
            Power your enterprise with a high-performance, feature-rich website tailored for success. 
            Our Enterprise Web Package is perfect for established businesses looking to scale their digital presence. 
            For just ₹29,999 (discounted from ₹39,999), you get a custom-designed 10-page website with premium SEO optimization, advanced contact forms, interactive elements, blog integration, and e-commerce readiness. 
            Stay ahead of the competition with a seamless, professional online experience. Grab this exclusive deal and transform your business today!
            </p>
            <br />

            <Link href="/letsConnect">
              <button className="dm-sans w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px] px-4 sm:px-6 py-2 sm:py-3 rounded-s-full rounded-e-full bg-black text-white border border-white hover:bg-white hover:text-black hover:border-[#8C52FF] duration-300 m-2 flex justify-center items-center relative overflow-hidden text-sm sm:text-base md:text-lg">
                <span className="relative z-10 mr-6">Read More</span>
              </button>
            </Link>
            {/* <div className="flex gap-4 items-center">
              <div className="flex gap-1">
                <div className="h-8 w-8 bg-white mt-10 text-center text-gray-800">
                  +
                </div>
                <div className="h-8 w-8 bg-white mt-10 text-center text-gray-800">
                  1
                </div>
                <div className="h-8 w-8 bg-white mt-10 text-center text-gray-800">
                  -
                </div>
              </div>

              <div className="flex justify-center mt-10">
                <button className="border border-white px-3 py-1 rounded-[20px] text-gray-500 hover:pr-7 hover:bg-[#8C52FF] hover:text-white transition-all duration-500 ease-in-out">
                  Add To Basket
                </button>
              </div>
            </div> */}
          </div>
        </section>
      </div>
    </main>
  );
}
