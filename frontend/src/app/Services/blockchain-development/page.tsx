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
          <div className="md:w-1/2 text-center md:text-left text-top  mt-16 md:mt-24">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              Blockchain Development
            </h1>
            <p className="mt-4 mb-4 lg:text-[24px] md:text-[24px] text-[16px] text-gray-300">
              Unlock the power of blockchain technology to enhance security,
              transparency, and efficiency across your business operations.
              Whether you need decentralized applications (dApps), smart
              contracts, or secure data-sharing solutions, our expert blockchain
              development services ensure seamless integration and innovation.
              Stay ahead in the digital era with cutting-edge blockchain
              solutions tailored to your industry needs.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/Blockchain Development.png"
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
            Optimizing Your Blockchain Development Journey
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
                Enhanced Security
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Leverage blockchain&apos;s tamper-proof structure to safeguard
                data and prevent unauthorized access. Perfect for sensitive
                transactions and recordkeeping.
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
                Transparent Transactions
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Ensure complete transparency with a decentralized ledger,
                fostering trust in every transaction.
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
                  className=" mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Cost-Effective Solutions
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Reduce overheads by eliminating intermediaries, streamlining
                operations, and enabling faster transactions.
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
                Smart Contracts
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]  mb-12">
                Automate agreements with self-executing smart contracts,
                reducing manual intervention and increasing efficiency.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4 px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5 mb-[-4]">
            Revolutionize Your Business with Blockchain
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            Comprehensive Blockchain Development Tailored to Your Needs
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
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold py-4">
            Blockchain Solutions Tailored for Every Industry
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px]  ">
            Blockchain technology is transforming industries across the globe.
            Whether it&apos;s enhancing transparency, ensuring data security,
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px]   mt-1 py-2">
            our blockchain solutions adapt to meet the unique challenges of
            every sector. Discover how blockchain can revolutionize your
            business, no matter your industry.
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
                  Blockchain provides real-time, transparent tracking of goods,
                  helping streamline operations and improve visibility. From
                  manufacturing to delivery, enhance security, reduce fraud, and
                  ensure product authenticity. With immutable records, optimize
                  your logistics, reduce costs, and improve efficiency across
                  your entire supply chain.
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
                    className="mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    On-Demand
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  Access blockchain solutions on-demand, empowering your
                  business to make quick, data-driven decisions. With
                  decentralized, real-time data sharing, gain insights
                  instantly, and ensure your operations stay agile, secure, and
                  transparent. Whether it’s tracking transactions or verifying
                  data, on-demand blockchain ensures your business never misses
                  a beat.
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
                  Blockchain technology offers conglomerates the ability to
                  integrate operations across multiple business units
                  seamlessly. From transparent financial reporting to secure
                  supply chain management, our blockchain solutions provide
                  centralized, immutable records that help streamline
                  decision-making, enhance accountability, and drive innovation
                  at every level of your enterprise.
                </p>
              </div>
            </details>

            {/* Other Industries section */}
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
                  Blockchain is versatile and can be adapted to a wide range of
                  industries beyond the traditional sectors. Whether it’s for
                  healthcare, energy, retail, real estate, or more, our tailored
                  blockchain solutions improve transparency, security, and
                  efficiency, empowering your business to stay ahead of the
                  competition.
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
