import React from "react";
import "./style.css";
import { FaArrowRight } from "react-icons/fa6";

export default function RelatedProduct() {
  return (
    <div>
      <h2 className="prod-head">Related Product</h2>
      <section className="product">
        <div className="card">
          <img src="images/card-img.png" />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="flex justify-center mt-2">
            <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-sm font-semibold  text-gray-700 border border-black rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white hover:px-10">
              Read More
              <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png" />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="flex justify-center mt-2">
            <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-sm font-semibold  text-gray-700 border border-black rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white hover:px-10">
              Read More
              <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png" />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="flex justify-center mt-2">
            <button className="flex gap-4 items-center btn relative overflow-hidden px-4 py-2 text-sm font-semibold  text-gray-700 border border-black rounded-[40px] cursor-pointer transition-all duration-500 z-10 group hover:text-white hover:px-10">
              Read More
              <span className="absolute top-0 left-0 w-0 h-full bg-[#8C52FF] transition-all duration-500 group-hover:w-full z-[-1]"></span>
            </button>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br /> <br />
      <br />
      <br />
    </div>
  );
}
