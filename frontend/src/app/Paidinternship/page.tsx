"use client";

import Image from "next/image";
import Header from "@/components/Header/Header";
import { useState, MouseEvent } from "react";
import Link from "next/link";
import Footer from "@/components/footer";
import InternshipCard from "../paid-internship/InternshipCard";

export default function InternshipSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = ["/images/Rectangle 8.png"];

  return (
    <div className="bg-black min-h-screen flex flex-col w-full text-white">
      <style jsx global>{`
        @keyframes ripple {
          0% {
            transform: translate(-60%, -20%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-60%, -20%) scale(4);
            opacity: 0;
          }
        }

        .animate-ripple {
          animation: ripple 1s ease-out;
        }
      `}</style>

      <div className="text-white w-full">
        <Header />
      </div>

      <div className="flex flex-col items-center flex-grow mt-16">
        {/* First Section */}
        <section className="w-full max-w-[90rem] px-4 md:px-12 py-16 text-white">
          <div className="max-w-[80rem] mx-auto flex flex-col md:flex-row items-center gap-10">
            {/* Text Content */}
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-bold text-[#8C52FF]">
                Internships
              </h2>
              <p className="text-[#8C52FF] mt-6 text-2xl md:text-3xl">
                Internships in business, engineering <br /> and technology, and
                more
              </p>
              <p className="text-lg md:text-xl text-white mt-4">
                You can explore all open internships on the Google <br />{" "}
                Careers site.
              </p>
              <Link href="/internships/all" className="block mt-4">
                <button
                  className="group text-[#8C52FF] text-lg md:text-xl relative inline-flex items-center justify-between bg-[#0A0A0A] hover:bg-[#8C52FF] hover:text-white border border-white hover:border-[#8C52FF] px-8 py-3 rounded-full transition-all duration-300 w-[320px] overflow-hidden"
                  onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => {
                    const ripple = e.currentTarget.querySelector(
                      ".ripple"
                    ) as HTMLElement;
                    ripple.style.left = "10%";
                    ripple.style.top = "20%";
                    ripple.classList.add("animate-ripple");
                  }}
                  onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => {
                    const ripple = e.currentTarget.querySelector(
                      ".ripple"
                    ) as HTMLElement;
                    ripple.classList.remove("animate-ripple");
                  }}
                >
                  <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                  <span>Explore all internships</span>
                  <span className="text-[#8C52FF] group-hover:text-white transition-colors duration-300">
                    →
                  </span>
                </button>
              </Link>
            </div>

            {/* Images Section */}
            <div className="md:w-1/2 flex justify-center relative">
              <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                {/* Background Shape */}
                <div className="absolute w-full h-full  rounded-full blur-3xl opacity-50" />

             <img src="/Vector (3).png" alt="" />

                {/* Top Image */}
                <div className="absolute top-0 left-6 w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden ml-[35px]  ">
                  <Image
                    src="/images/Ellipse 1.png"
                    alt="Interns"
                    width={192}
                    height={192}
                    className="object-cover w-full h-auto"
                  />
                </div>

                {/* Bottom Image */}
                <div className="absolute bottom-0 left-12 w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden -ml-[90px] -mb-12">
                  <Image
                    src="/images/Ellipse 3.png"
                    alt="Interns"
                    width={192}
                    height={192}
                    className="object-cover w-full h-auto"
                  />
                </div>

                {/* Center Image */}
                <div className="absolute bottom-6 right-0 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden -mr-[30px] mb-[30px]">
                  <Image
                    src="/images/Ellipse 2.png"
                    alt="Interns"
                    width={176}
                    height={176}
                    className="object-cover w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Second Section */}
        <section className="bg-black text-white py-12 px-4 md:px-6 flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-[90rem] border-[1px] border-gray-600 my-8">
          {/* Image with Border Effect */}
          <div className="relative w-full md:w-1/2 flex justify-center">
            <div className="relative w-[90%] max-w-3xl rounded-lg overflow-hidden border-2 border-blue-500 shadow-lg">
              <Image
                src={images[currentSlide]}
                alt="Our Interns"
                width={1000}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full ${
                    index === currentSlide ? "bg-white" : "bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Text Section */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-[#8C52FF]">
              Our interns
            </h2>
            <p className="text-gray-300 mt-4 text-xl md:text-2xl leading-relaxed">
              Our benefits support your well-being at work and <br /> at home,
              so you can achieve your aspirations <br /> personally and
              professionally.
            </p>
          </div>
        </section>

        <InternshipCard />
      </div>

      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}
