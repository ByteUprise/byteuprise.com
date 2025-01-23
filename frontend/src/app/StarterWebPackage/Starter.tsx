import React from "react";
import "./style.css";
import Header from "@/components/Header/Header";
import { FaArrowRight } from "react-icons/fa6";

export default function Starter() {
  return (
    <main className="bg-black text-white">
      <Header />
      <div>
        <section className="container">
          <div className="flex-item test">
            <img src="images/starter.png" alt="starter-img" className="image" />
          </div>
          <div className="flex-item test1">
            <h1 className="head-1">
              Home/Websitedevelopment/Starter Website Development Package
            </h1>
            <h2 className="head-2">Website development</h2>

            <h3 className="head-3">Starter Web Package</h3>
            <div className="amt">
              <p className="price1">&#8377; 9,999.00.</p>
              <p className="price">&#8377; 7,999.00.</p>
            </div>
            <p className="para">
              Embark on your online journey with simplicity and impact. Our
              Starter Web Package is perfect for personal portfolios and small
              businesses venturing into the digital space. For just &#8377;
              7,999 (discounted from &#8377; 9,999), you get a 1-page website
              with responsive design , basic SEO optimization , contact form
              integration , and social media linkage. Take advantage of this
              limited-time offer and establish your captivating online presence
              today!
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
                <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-sm font-semibold  text-gray-700 border border-white rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white">
                  Add To Basket
                  <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
