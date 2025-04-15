"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link"; 
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const EcommerceSolutionsPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />

      <div className="bg-black text-white font-sans">
        {/* Header Section */}
        <div className=" flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px]">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-top  mt-16">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Consulting
            </h1>
            <p className="mt-4 mb-4 lg:text-[24px] md:text-[24px] text-[16px]   text-gray-300">
              Our consulting services are intended to provide you with the
              strategic direction you need to overcome obstacles, streamline
              processes, and spur expansion. We provide professional guidance
              and tailored outcomes to satisfy your business needs, whether
              you&apos;re looking to increase efficiency, implement new technologies,
              or pursue new opportunities.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center md:mt-4">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/consulting.png"
                alt="Ecommerce Illustration"
                width={700}
                height={700}
                className=" object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-6 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="lg:text-[60px] md:text-[50px] text-[32px] p-5 mb-16 font-bold text-white">
            Optimizing Your Consulting Journey
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 py-4 md:py-16">
            {/* Card 1 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg1.png"
                  alt="Strategy Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Tailored Business Strategy
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We provide customized strategies that align with your business
                objectives. From market analysis to competitor benchmarking, we
                ensure your approach is optimized for success.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg2.png"
                  alt="Product Design Icon"
                  width={96}
                  height={96}
                  className=" mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Process Optimization
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Improve operational efficiency by streamlining processes,
                reducing costs, and maximizing productivity. Our consultants
                will help you identify bottlenecks and implement solutions for
                smoother operations.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg3.png"
                  alt="Development Icon"
                  width={96}
                  height={96}
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Technology & Digital Transformation
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Stay ahead of the competition by embracing digital
                transformation. We guide you through the adoption of new
                technologies, from cloud solutions to AI, ensuring a seamless
                integration with your business.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white rounded-lg shadow-2xl hover:bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-white via-white to-[#8357DA] transition-all duration-300 ease-in-out">
              <div className="flex justify-center">
                <Image
                  src="/images/uiuximg4.png"
                  alt="QA Icon"
                  width={96}
                  height={96}
                  className=" mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Market Expansion & Growth
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                Ready to expand into new markets or grow your business? Our
                consultants help you identify growth opportunities, develop
                expansion strategies, and navigate the complexities of new
                markets.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5 mb-[-4]">
            Expert Consulting Services to Drive Business Growth
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            Strategic insights and actionable solutions to help your business
            thrive in todays competitive landscape.&quot;
          </p>
          <Link href="/letsConnect">
          <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] :bg-transparent :border-white -all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
            <span className="relative z-10 mr-6">Read More</span>
            <svg
              width="30"
              height="20"
              xmlns="http://www.w3.org/2000/svg"
              fillRule="evenodd"
              clipRule="evenodd"
              className="mr-3 absolute right-0 translate-x-[0%] transition-transform duration-700 ease-in-out"
            >
              <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z" />
            </svg>
          </button>
          </Link>
          {/* Add this style block */}
          <style jsx>{`
            .svg-animation {
              animation: move-svg 1.5s ease-in-out infinite;
            }

            @keyframes move-svg {
              0% {
                transform: translateX(0) scale(1);
                opacity: 1;
              }
              50% {
                transform: translateX(120%) scale(0.5);
                opacity: 0;
              }
              51% {
                transform: translateX(-120%) scale(0.5);
                opacity: 0;
              }
              100% {
                transform: translateX(0) scale(1);
                opacity: 1;
              }
            }

            button:hover svg {
              animation: move-svg 1.5s ease-in-out infinite;
            }
          `}</style>
        </div>

        {/* Serving Every Industry */}
        <div className="mt-16 bg-black text-white py-8 mb-16 px-[20px] md:px-[105px]">
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Unlock Your Business Potential with Our Consulting Services
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px] ">
            Our consulting services are designed to provide you with the
            strategic guidance needed to navigate challenges, optimize
            operations, and accelerate growth.
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px]  mt-1 py-2">
            Whether you&apos;re seeking to improve efficiency, implement new
            technologies, or expand into new markets, we offer expert advice and
            customized solutions to meet your business needs.
          </p>
          <div className="space-y-8 py-4 md:py-32 gap-8">
            {/* Supply Chain */}
            <details className="group bg-white p-4 rounded-xl text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxSupplyChain.png"
                    alt="Supply Chain Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Supply Chain
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  Optimize your supply chain with tailored strategies that
                  enhance transparency, efficiency, and cost-effectiveness. From
                  demand forecasting to inventory management and logistics
                  optimization, our consulting solutions ensure smooth and
                  reliable supply chain operations. Drive efficiency at every
                  step and meet customer demands with confidence.
                </p>
              </div>
            </details>

            {/* On-Demand */}
            <details className="group bg-white p-4 rounded-xl text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxOnDemand.png"
                    alt="On-Demand Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    On-Demand
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  Simplify the complexities of managing diverse business units
                  with our expert consulting services. From streamlining
                  processes across divisions to implementing unified strategies,
                  we provide solutions that drive collaboration, innovation, and
                  long-term success for conglomerates.
                </p>
              </div>
            </details>

            {/* Conglomerate */}
            <details className="group bg-white p-4 rounded-xl text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxConglomerate.png"
                    alt="Conglomerate Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Conglomerate
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  No matter your sector, our consulting services are tailored to
                  meet your unique challenges. From healthcare and education to
                  retail and manufacturing, we deliver strategic insights and
                  practical solutions that empower your industry to thrive in a
                  competitive landscape.
                </p>
              </div>
            </details>

            {/* Other Industries */}
            <details className="group bg-white p-4 rounded-xl text-black transition-all duration-300">
              <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/uiuxOtherIndustries.png"
                    alt="Other Industries Icon"
                    width={32}
                    height={32}
                    className=" mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Other Industries
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  Whatever the industry, our ecommerce solutions can be tailored
                  to match your business needs and scale with your success.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EcommerceSolutionsPage;
