"use client";

import React from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Link from "next/link"; 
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
          <div className="md:w-1/2 text-center md:text-left text-top   mt-16 md:mt-36 ">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Data Analytics & Power BI
            </h1>
            <p className="mt-4 mb-4 lg:text-[24px] md:text-[24px] text-[16px]   text-gray-300">
              In the digital age, data is the new oil. With our Data Analytics
              expertise and Power BI solutions, we help businesses turn complex
              datasets into powerful insights. Whether it&apos;s improving
              operational efficiency, forecasting trends, or driving smarter
              decisions, our services are designed to fuel your growth.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-[250px]">
            <div className="md:w-[600px] md:h-[10px] rounded-lg flex items-center justify-center  ">
              {/* Replace the div below with your actual image */}
              <Image
                src="/data Anyalytcis.jpg"
                alt="Ecommerce Illustration"
                width={600}
                height={10}
                className=" rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px] md:mt-[300px]">
          <h2 className=" lg:text-[60px] md:text-[50px] text-[32px] p-5 mb-16 font-bold text-white">
            Optimizing Your Data Analytics & Power BI Journey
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
                Interactive Dashboards
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Get a 360° view of your business operations with real-time,
                visually rich dashboards. Customize data visualization to meet
                your business needs and make critical decisions faster.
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
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Data Integration & Cleansing
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Consolidate data from multiple sources into a single platform.
                Our integration and cleansing services ensure your datasets are
                accurate, consistent, and analysis-ready.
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
                Predictive Analytics
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Stay ahead of the competition with predictive analytics. Utilize
                machine learning models to forecast customer behavior, sales
                trends, and more for proactive planning.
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
                Custom Power BI Solutions
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                Every business is unique, and so are our Power BI solutions.
                Build dashboards tailored to your industry and KPIs, enabling
                smarter decisions and faster growth.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5 mb-[-4]">
            Empower Your Team with Power BI
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            Our comprehensive training programs equip your team with the skills
            to leverage Power BI for data-driven decision-making.
          </p>
          <Link href="/letsConnect">
            <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
              <span className="relative z-10 mr-6">Learn More</span>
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
          <h2 className="text-center  lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Unlock Efficiency in Your Supply Chain with Data Analytics & Power
            BI
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2lg:text-[24px] md:text-[24px] text-[16px]">
            Power BI helps you track inventory, forecast demand, optimize
            logistics, and analyze supplier performance—all and ensure seamless
            operations with data-driven solutions.
          </p>
          <p className="text-center text-gray-300lg:text-[24px] md:text-[24px] text-[16px] mt-1 py-2">
            Transform your supply chain with real-time insights and smarter
            decisions.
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
                  In today’s competitive market, an optimized supply chain is
                  key to staying ahead. Power BI and advanced data analytics
                  enable businesses to track inventory, predict demand, and
                  streamline logistics in real-time. Make faster, data-driven
                  decisions by visualizing your entire supply chain with
                  interactive dashboards that help reduce costs, increase
                  productivity, and manage risks.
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
                  In the fast-paced business world, on-demand analytics is
                  essential for quick decision-making. Power BI empowers your
                  team to access key metrics and insights on-demand. Whether
                  it&apos;s sales, financial data, or customer behavior, view
                  interactive dashboards on any device, ensuring your team is
                  always informed and ready to act at a moment’s notice.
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
                  Managing multiple business units requires seamless data
                  integration. Power BI helps conglomerates unify their data
                  under one powerful platform, allowing executives to view
                  performance across diverse divisions from one dashboard.
                  Consolidate financial, operational, and customer data for
                  actionable insights that drive growth and streamline
                  decision-making.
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
                  No matter your industry, Power BI and data analytics can help
                  your business stay ahead. From retail to healthcare, financial
                  services to manufacturing, we offer industry-specific
                  solutions that provide deep insights into your business
                  performance. Unlock new opportunities, optimize processes, and
                  drive growth with tailored data analytics solutions.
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
