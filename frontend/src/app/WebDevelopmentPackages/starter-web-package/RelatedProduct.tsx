import React from "react";
import "./style.css";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link"; 

export default function RelatedProduct() {
  return (
    <div className=" md:px-[50px]">
      <h2 className="prod-head ">Related Product</h2>
      <section className="product mt-16">
        <div className="card">
          <Image src="/images/card-img.png" alt="card "height={200} width={400} />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>

          <div className="flex justify-center mt-4 items-center">
          <Link href="/letsConnect">
            <button className="flex group border border-black text-center rounded-[20px] overflow-hidden p-1 transition-all duration-500 pl-4 pr-4 hover:bg-[#8C52FF] hover:text-white gap-2 hover:pr-8 hover:pl-8 text-gray-500">
              Read More
              <FaArrowRight className="opacity-0 group-hover:opacity-90 text-white transition-opacity duration-300 mt-1" />
            </button>
          </Link>
          </div>
        </div>

        <div className="card">
          <Image src="/images/card-img.png" alt="card " height={200} width={400}/>
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="flex justify-center mt-4 items-center">
          <Link href="/letsConnect">
            <button className="flex group border border-black text-center rounded-[20px] overflow-hidden p-1 transition-all duration-500 pl-4 pr-4 hover:bg-[#8C52FF] hover:text-white gap-2 hover:pr-8 hover:pl-8 text-gray-500">
              Read More
              <FaArrowRight className="opacity-0 group-hover:opacity-90 text-white transition-opacity duration-300 mt-1" />
            </button>
          </Link>
          </div>
        </div>

        <div className="card">
          <Image src="/images/card-img.png" alt="card " height={200} width={400} />
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="flex justify-center mt-4 items-center">
          <Link href="/letsConnect">
            <button className="flex group border border-black text-center rounded-[20px] overflow-hidden p-1 transition-all duration-500 pl-4 pr-4 hover:bg-[#8C52FF] hover:text-white gap-2 hover:pr-8 hover:pl-8 text-gray-500">
              Read More
              <FaArrowRight className="opacity-0 group-hover:opacity-90 text-white transition-opacity duration-300 mt-1" />
            </button>
            </Link>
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
