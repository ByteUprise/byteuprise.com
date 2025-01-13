import React from "react";
import Image from "next/image";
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
<div className="max-w-7xl mx-auto px-4 py-8">
  {/* Intro Section */}
  <div className="flex flex-col md:flex-row items-center gap-8">
    <div className="flex-1">
      <h2 className="text-5xl font-bold">UI/UX Design</h2>
      <p className="mt-4 text-gray-300 text-lg">
        Shaping your ideas and molding them to look effectively appealing
        and easy to navigate for your users. Our UI/UX design and
        development services strike the perfect balance between creative
        virtualization and disciplined composition.
      </p>
    </div>
    <div className="flex-1">
      <Image
        src="/images/uiuxcube.png"
        alt="Design Cube"
        width={500}
        height={500}
        className="rounded-md transition-transform duration-500 hover:scale-110"
      />
    </div>
  </div>


        {/* Development Journey Section */}
        <div className="text-center mt-16 bg-black py-8">
  <h2 className="text-2xl font-bold">Streamlining the Development Journey</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
    {/* Card 1 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-purple-600 hover:text-white">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg1.png" 
          alt="Strategy Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Strategy and Research</h3>
      <p className="text-gray-700 mt-2 hover:text-white">
        Evolving design elements to provide an interactive experience across
        multiple platforms.
      </p>
    </div>

    {/* Card 2 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-purple-600 hover:text-white">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg2.png" 
          alt="Product Design Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Prospective Product Design</h3>
      <p className="text-gray-700 mt-2 hover:text-white">
        Every critical point can save you time and keep you ahead of the curve.
      </p>
    </div>

    {/* Card 3 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-purple-600 hover:text-white">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg3.png" 
          alt="Development Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Robust and Secure Development</h3>
      <p className="text-gray-700 mt-2 hover:text-white">
        Accelerate your ideas with our innovative design strategies tailored
        for business needs.
      </p>
    </div>

    {/* Card 4 */}
    <div className="p-4 bg-white rounded-lg shadow-md transition duration-300 hover:bg-purple-600 hover:text-white">
      <div className="flex justify-center">
        <img
          src="/images/uiuximg4.png"
          alt="QA Icon"
          className="w-12 h-12 mb-4"
        />
      </div>
      <h3 className="text-lg font-bold text-black">Quality Assurance and Support</h3>
      <p className="text-gray-700 mt-2 hover:text-white">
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
  <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[white] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2 text-black flex justify-center items-center">
    Read More
    <svg width="24" height="20" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" className="ml-2">
      <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z"/>
    </svg>
  </button>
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
  <details className="group bg-white p-4 rounded-md text-black hover:bg-black hover:text-white transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxSupplyChain.png"
          alt="Supply Chain Icon"
          className="w-6 h-6 mr-2"
        />
        Supply Chain
      </div>
      <span className="group-hover:text-white text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 group-hover:text-gray-300">
      <p>Specialized design services tailored for supply chain needs.</p>
      <p>
        Our expertise includes optimizing supply chain workflows, developing
        seamless interfaces, and ensuring user-centric designs for logistics
        and inventory management tools.
      </p>
    </div>
  </details>

  {/* On-Demand */}
  <details className="group bg-white p-4 rounded-md text-black hover:bg-black hover:text-white transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxOnDemand.png"
          alt="On-Demand Icon"
          className="w-6 h-6 mr-2"
        />
        On-Demand
      </div>
      <span className="group-hover:text-white text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 group-hover:text-gray-300">
      <p>Dynamic UI/UX solutions for on-demand service applications.</p>
      <p>
        We provide user-friendly designs for on-demand platforms, enhancing
        customer experience and ensuring a seamless connection between service
        providers and end users.
      </p>
    </div>
  </details>

  {/* Conglomerate */}
  <details className="group bg-white p-4 rounded-md text-black hover:bg-black hover:text-white transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxConglomerate.png"
          alt="Conglomerate Icon"
          className="w-6 h-6 mr-2"
        />
        Conglomerate
      </div>
      <span className="group-hover:text-white text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 group-hover:text-gray-300">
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
  <details className="group bg-white p-4 rounded-md text-black hover:bg-black hover:text-white transition-all duration-300">
    <summary className="cursor-pointer text-lg font-semibold flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="/images/uiuxOtherIndustries.png"
          alt="Other Industries Icon"
          className="w-6 h-6 mr-2"
        />
        Other Industries
      </div>
      <span className="group-hover:text-white text-purple-600">▼</span>
    </summary>
    <div className="mt-4 text-gray-700 group-hover:text-gray-300">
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
    </div>
  );
};

export default UIUXDesignPage;
