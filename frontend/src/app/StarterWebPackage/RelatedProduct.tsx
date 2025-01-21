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
          <div className="read-btn">
            <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-6 text-xs py-6 mr-6  mt-10 hover:bg-[#8357DA] hover:px-8 hover:text-white transition-all duration-300 flex  ">
              Add to basket
              <p className="card-arr">
                <FaArrowRight />
              </p>
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png" />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="read-btn">
            <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-6 text-xs py-6 mr-6  mt-10 hover:bg-[#8357DA] hover:px-8 hover:text-white transition-all duration-300 flex  ">
              Add to basket
              <p className="card-arr">
                <FaArrowRight />
              </p>
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png" />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="read-btn">
            <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-6 text-xs py-6 mr-6  mt-10 hover:bg-[#8357DA] hover:px-8 hover:text-white transition-all duration-300 flex  ">
              Add to basket
              <p className="card-arr">
                <FaArrowRight />
              </p>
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
