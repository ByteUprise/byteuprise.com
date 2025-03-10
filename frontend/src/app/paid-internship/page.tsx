'use client'

import Image from "next/image";
import { useState } from "react";
import InternshipCard from "../paid-internship/InternshipCard";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

export default function InternshipSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = ["/Rectangle 8.png"]; // Ensure this image exists in the public folder

  return (

    <main>
      <div className="text-white">
        <Header />
      </div>
      <div className="bg-black min-h-screen flex flex-col items-center justify-center w-full overflow-x-hidden">

        {/* First Section */}
        <section className="w-full max-w-7xl px-6 md:px-12 py-16 text-white flex flex-col items-center">
          <div className="max-w-5xl w-full flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
            {/* Text Content */}
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold text-[#8C52FF]">Internships</h2>
              <p className="text-[#8C52FF] mt-4 text-2xl">
                Internships in business, engineering <br /> and technology, and more
              </p>
              <p className="text-lg text-white mt-2">
                You can explore all open internships on the Google <br /> Careers site.
              </p>
              <button className="group text-xs md:text-xl relative inline-block border-[1px] border-gray-600 hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] px-8 py-2 my-4 rounded-full transition-all duration-300 w-[290px]">
                Explore all internships <span className="text-[#8C52FF]">→</span>
              </button>
            </div>

            {/* Images Section */}
            <div className="md:w-1/2 flex justify-center relative">
              <div className="relative w-[300px] h-[300px] flex items-center justify-center">
                {/* Background Shape */}
                <div className="absolute w-full h-full bg-purple-600 rounded-full blur-3xl opacity-50" />
                <div className="absolute top-0 left-6 w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden  -ml-[40px]">
                  <Image src="/Ellipse 1.png" alt="Interns" width={160} height={160} className="object-cover w-full h-auto" />
                </div>

                {/* Bottom Image */}
                <div className="absolute bottom-0 left-16 w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden  -ml-[120px] -mb-16">
                  <Image src="/Ellipse 3.png" alt="Interns" width={160} height={160} className="object-cover w-full h-auto" />
                </div>

                {/* Center Image */}
                <div className="absolute bottom-8 right-0 w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden  -mr-[30px]">
                  <Image src="/Ellipse 2.png" alt="Interns" width={140} height={140} className="object-cover w-full h-auto" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Second Section */}
        <section className="bg-black text-white py-12 px-6 flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-7xl border-[1px] border-gray-600 my-8">
          {/* Image with Border Effect */}
          <div className="relative w-full md:w-1/2 flex justify-center">
            <div className="relative w-[90%] max-w-lg rounded-lg overflow-hidden border-2 border-blue-500 shadow-lg">
              <Image src={images[currentSlide]} alt="Our Interns" width={600} height={350} className="w-full h-auto" />
            </div>
            <div className="absolute bottom-2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full ${index === currentSlide ? "bg-white" : "bg-gray-500"}`}
                />
              ))}
            </div>
          </div>

          {/* Text Section */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-[#8C52FF]">Our interns</h2>
            <p className="text-gray-300 mt-2 text-lg">
              Our benefits support your well-being at work and <br /> at home, so you can achieve your aspirations <br /> personally and professionally.
            </p>
          </div>
        </section>

        <InternshipCard />

      </div>

      <Footer/>
    </main>


  );
}
