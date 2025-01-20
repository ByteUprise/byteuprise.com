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
            <div className="main-div">
              <div className="inside-div">
                <div className="sub">
                  <p className="sub-symbol">-</p>
                </div>
                <div>
                  <p className="count">1</p>
                </div>
                <div className="add">
                  <p className="sub-symbol">+</p>
                </div>
              </div>
              <div className="button">
                <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-6 text-xs py-6 mr-6  mt-10 hover:bg-[#8357DA] hover:px-8 hover:text-white transition-all duration-300 flex ">
                  Add to basket
                  <p>
                    <FaArrowRight className="arrow" />
                  </p>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
