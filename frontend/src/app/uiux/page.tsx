"use client";

import React from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const UIUXDesignPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header Section */}
      <Header />
      <div className="bg-purple-600 p-4 text-center rounded-xl">
  <h1 className="text-2xl font-bold text-black">UI/UX Design</h1>
</div>

{/* Main Content Section */}
<div className="max-w-7xl mx-auto px-4 py-16 bg-black text-white relative">
  {/* GIF Section */}
  <div className="relative w-full">
    <img
      src="/images/uiuxcube.gif"
      alt="Design Cube"
      className="w-full h-auto" 
    />
    {/* Text Section */}
    <div className="absolute inset-0 flex flex-col items-left justify-left text-left p-4">
      <h2 className="text-5xl font-bold mb-6">UI/UX Design</h2>
      <p className="text-lg leading-relaxed text-gray-300 max-w-3xl">
        Shaping your ideas and molding them to look <br/> effectively appealing
        and easy to navigate <br/> for your users. Our UI/UX design and <br/>
        development services strike the perfect <br/> balance between creative
        virtualization <br/> and disciplined composition.
      </p>
    </div>
  </div>



  <div className="text-center mt-16 bg-black py-8">
  <h2 className="text-2xl font-bold text-white">Streamlining the Development Journey</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
    {/* Card 1 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg1.png" 
          alt="Strategy Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Strategy and Research</h3>
      <p className="text-gray-700 mt-2">
        Evolving design elements to provide an interactive experience across
        multiple platforms.
      </p>
    </div>

    {/* Card 2 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg2.png" 
          alt="Product Design Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Prospective Product Design</h3>
      <p className="text-gray-700 mt-2">
        Every critical point can save you time and keep you ahead of the curve.
      </p>
    </div>

    {/* Card 3 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg3.png" 
          alt="Development Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Robust and Secure Development</h3>
      <p className="text-gray-700 mt-2">
        Accelerate your ideas with our innovative design strategies tailored
        for business needs.
      </p>
    </div>

    {/* Card 4 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-3000 hover:bg-gradient-to-br hover:from-white hover:via-white hover:to-purple-800">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg4.png"
          alt="QA Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Quality Assurance and Support</h3>
      <p className="text-gray-700 mt-2">
        Ensure top-notch performance with reliable QA testing and robust
        support systems.
      </p>
    </div>
  </div>
</div>



{/* Call to Action */}
<div className="mt-16 bg-purple-600 text-center py-8 rounded-xl flex flex-col items-center">
  <h3 className="text-3xl font-bold py-5">Your Ideas and Our Empirical Solutions</h3>
  <p className="text-gray-200 mt-2 py-5">
    We offer creatively elegant and functionally articulate designs for
    enhancing your visual presence.
  </p>
  <button className="dm-sans w-[160px] px-6 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center relative overflow-hidden">
    <span className="relative z-10">Read More</span>
    <svg
      width="30"
      height="20"
      xmlns="http://www.w3.org/2000/svg"
      fillRule="evenodd"
      clipRule="evenodd"
      className="ml-3 absolute right-0 translate-x-[0%] transition-transform duration-700 ease-in-out"
    >
      <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z" />
    </svg>
  </button>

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
        <div className="mt-16 bg-black text-white py-8">
  <h2 className="text-center text-4xl font-bold py-4">Serving Every Industry</h2>
  <p className="text-center text-gray-200 mt-2 py-2 text-lg">
    We have been successfully serving every industry
  </p>
  <p className="text-center text-gray-300 text-md mt-1 py-2">
    Trust our designing process and skills as they will leave a positive and healthy brand perception on your users.
  </p>
  <div className="mt-8 space-y-4">
  {/* Supply Chain */}
  <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxSupplyChain.png"
          alt="Supply Chain Icon"
          className="w-6 h-6 mr-2"
        />
        Supply Chain
      </div>
      <span className=" text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 ">
      <p>Specialized design services tailored for supply chain needs.</p>
      <p>
        Our expertise includes optimizing supply chain workflows, developing
        seamless interfaces, and ensuring user-centric designs for logistics
        and inventory management tools.
      </p>
    </div>
  </details>

  {/* On-Demand */}
  <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxOnDemand.png"
          alt="On-Demand Icon"
          className="w-6 h-6 mr-2"
        />
        On-Demand
      </div>
      <span className="text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700">
      <p>Dynamic UI/UX solutions for on-demand service applications.</p>
      <p>
        We provide user-friendly designs for on-demand platforms, enhancing
        customer experience and ensuring a seamless connection between service
        providers and end users.
      </p>
    </div>
  </details>

  {/* Conglomerate */}
  <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxConglomerate.png"
          alt="Conglomerate Icon"
          className="w-6 h-6 mr-2"
        />
        Conglomerate
      </div>
      <span className=" text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 ">
      <p>
        Enterprise-grade design and development tailored for large corporations.
      </p>
      <p>
        Our solutions are aimed at streamlining operations, building scalable
        interfaces, and crafting sophisticated dashboards for business leaders
        and executives.
      </p>
    </div>
  </details>

  {/* Other Industries */}
  <details className="group bg-white p-4 rounded-md text-black transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxOtherIndustries.png"
          alt="Other Industries Icon"
          className="w-6 h-6 mr-2"
        />
        Other Industries
      </div>
      <span className=" text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 ">
      <p>Custom design solutions to meet diverse business needs.</p>
      <p>
        From healthcare to education, we design platforms that cater to specific
        industry challenges, ensuring maximum efficiency and user engagement.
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

export default UIUXDesignPage;
