import React from "react";
import "./style.css";
import Header from "@/components/Header/Header";
import Image from "next/image";

export default function Business() {
  return (
    <main className="bg-black text-white">
      <Header />
      <div>
        <section className="container px-[80px]">
          <div className="flex-item test mt-24">
            <Image src="/images/starter.png" alt="Business-img" className="image md:h-[auto] md:w-[100%]" width={400} height={400} />
          </div>
          <div className="flex-item test1">
            <h1 className="head-1 text-center md:text-left text-[16px] md:text-lg mt-24">
              Home/Websitedevelopment/Business Website Development Package
            </h1>
            <h2 className="head-2 text-center md:text-left text-[16px] md:text-lg">Website development</h2>

            <h3 className="head-3 text-center md:text-left text-[40px] md:text-5xl">Business Web Package</h3>
            <div className="amt text-center md:text-left">
              <p className="price1">&#8377; 9,999.00.</p>
              <p className="price">&#8377; 7,999.00.</p>
            </div>
            <p className="para text-center md:text-left">
            Elevate your business with a professional website designed to attract and engage customers.
              Our Business Web Package includes a multi-page responsive design, SEO optimization, 
              contact forms, social media integration, and more. Get this premium package today at 
              just &#8377; 24,999 (discounted from &#8377; 29,999).
            </p>

            <div className="flex gap-4 items-center">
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
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
