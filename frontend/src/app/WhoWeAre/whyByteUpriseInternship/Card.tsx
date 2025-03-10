import React from "react";
import "./style.css";

const Card = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 text-center">
        {/* Card 1 */}
        <div className="bg-white text-black p-8 rounded-xl shadow-xl w-[250px] h-[200px] mx-auto">
          <h1 className="text-5xl font-bold text-purple-500">299</h1>
          <p className="text-lg mt-3">Success in getting happy customers</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white text-black p-8 rounded-xl shadow-xl w-[250px] h-[200px] mx-auto">
          <h1 className="text-5xl font-bold text-purple-500">25K+</h1>
          <p className="text-lg mt-3">Thousands of successful businesses</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white text-black p-8 rounded-xl shadow-xl w-[250px] h-[200px] mx-auto">
          <h1 className="text-5xl font-bold text-purple-500">120</h1>
          <p className="text-lg mt-3">Total clients who love ByteUprise</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white text-black p-8 rounded-xl shadow-xl w-[250px] h-[200px] mx-auto">
          <h1 className="text-5xl font-bold text-purple-500">5</h1>
          <p className="text-lg mt-3">Star reviews by satisfied clients</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
