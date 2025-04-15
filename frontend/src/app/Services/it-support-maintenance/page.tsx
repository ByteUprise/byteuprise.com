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
          <div className="md:w-1/2 text-center md:text-left text-top  mt-20 md:mt-24">
            <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-8">
              IT Support & Maintenance
            </h1>
            <p className="mt-4 mb-4 lg:text-[24px] md:text-[24px] text-[16px] text-gray-300">
              Your business relies on technology keep it running smoothly with
              our IT support and maintenance services. We provide proactive
              monitoring, troubleshooting, and fast issue resolution to minimize
              downtime and maximize efficiency. With system maintenance, and
              security updates, we ensure your IT infrastructure stays reliable,
              so you can focus on growing your business without disruptions.
            </p>
          </div>

          {/* Right Side: Image Placeholder */}
          <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="md:w-[860px] md:h-[860px] rounded-lg flex items-center justify-center">
              {/* Replace the div below with your actual image */}
              <Image
                src="/IT support.png"
                alt="Ecommerce Illustration"
                width={700}
                height={700}
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-16 bg-black py-8 px-[20px] md:px-[105px]">
          <h2 className="lg:text-[60px] md:text-[50px] text-[32px] p-5 mb-16 font-bold text-white">
            Optimizing Your IT Support & Maintenance Journey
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
                  className=" mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Proactive Maintenance
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                We don’t just fix problems, we prevent them. Our proactive
                maintenance services ensure that your IT infrastructure is
                regularly updated and optimized to run smoothly without
                interruptions.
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
                {" "}
                IT Troubleshooting & Issue Resolution
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Get quick resolution for any IT issue, whether it’s hardware
                malfunctions, software glitches, or network problems. Our team
                is equipped to handle and resolve challenges efficiently.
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
                System Upgrades & Installations
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px]">
                Keep your systems up-to-date with the latest software and
                hardware upgrades. Our team ensures smooth installations and
                upgrades to improve performance and security.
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
                  className="mb-4 mt-8"
                />
              </div>
              <h3 className="md:text-2xl text-[24px] font-bold text-black">
                Security & Compliance
              </h3>
              <p className="text-gray-900 mt-2 md:text-lg text-[16px] mb-12">
                Safeguard your business with top-tier cybersecurity and
                compliance services. We ensure your IT systems are protected
                against cyber threats and fully compliant with industry
                standards and regulations.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-[#8C52FF] text-center py-4px-[20px] md:px-[105px] rounded-3xl flex flex-col items-center w-10/12 mx-auto">
          <h3 className="md:text-4xl text-[32px] font-bold py-5 mb-[-4]">
            Reliable 24/7 IT Support & Monitoring
          </h3>
          <p className="text-gray-200 py-5 mb-4 md:text-2xl text-[16px]">
            Our dedicated team ensures continuous monitoring and expert support
            to keep your systems running smoothly, minimizing downtime and
            maximizing productivity.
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
          <h2 className="text-center lg:text-[60px] md:text-[50px] text-[32px]  font-bold py-4">
            Tailored IT Solutions for Every Business&quot;
          </h2>
          <p className="text-center text-gray-200 mt-2 py-2 lg:text-[24px] md:text-[24px] text-[16px] ">
            Network Support & Management Ensure your network infrastructure is
            secure, reliable, and optimized.
          </p>
          <p className="text-center text-gray-300 lg:text-[24px] md:text-[24px] text-[16px]  mt-1 py-2">
            Hardware & Software Support Troubleshoot, repair, and upgrade your
            IT equipment and software.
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
                  Harness the power of advanced technology to optimize your
                  supply chain. With blockchain and AI-powered solutions,
                  achieve transparency, improve efficiency, and ensure the
                  security of your transactions. From real-time tracking to
                  predictive analytics, our solutions offer the tools to
                  streamline operations, reduce costs, and enhance
                  decision-making across your supply chain.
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
                  Stay agile with on-demand IT solutions that provide real-time
                  support and instant access to critical systems. Whether it’s
                  resolving an issue, scaling infrastructure, or accessing data
                  analytics, our on-demand services ensure you have the support
                  you need, exactly when you need it. Boost operational
                  efficiency and minimize downtime with our flexible and
                  immediate solutions.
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
                    className="mr-2 ml-2"
                  />
                  <p className="text-center text-xl font-bold text-black text-cm mt-1 py-2 ml-4">
                    Conglomerate
                  </p>
                </div>
                <span className="text-purple-600">▼</span>
              </summary>
              <div className="mt-4 text-black ml-16">
                <p>
                  For large-scale enterprises with diverse operations,
                  blockchain and IT solutions can unify your business processes
                  and streamline management. From secure data sharing to
                  advanced analytics, we provide scalable solutions that enhance
                  operational efficiency, reduce costs, and promote transparency
                  across all divisions. Empower your conglomerate to drive
                  innovation, collaboration, and growth with tailored blockchain
                  and IT services.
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
                  No matter your industry, our blockchain and IT solutions are
                  tailored to meet the specific needs of your business. Whether
                  it&apos;s healthcare, retail, finance, or any other sector, we
                  offer customized solutions that drive efficiency, reduce risk,
                  and improve transparency. Empower your organization with
                  cutting-edge technology to stay ahead in the digital age.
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
