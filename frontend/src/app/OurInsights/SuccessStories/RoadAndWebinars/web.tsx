import React from "react";

const WebinarDetails = () => {
  return (
    <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 mt-16">
      <div className="bg-black text-white p-6 rounded-xl shadow-lg w-full flex flex-col md:flex-row items-start md:items-center space-x-0 md:space-x-8 border-2 border-purple-600 relative overflow-hidden">
        <div className="w-full md:w-1/2 z-10 px-6">
          <h2 className="text-2xl font-bold mb-2">Webinar Details</h2>
          <p className="text-sm text-gray-400">Guest Speaker</p>
          <h3 className="text-lg font-semibold mb-4">Michael Smith</h3>
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-white text-black py-2 px-4 rounded-lg font-bold">Mon 12 March</div>
            <div className="bg-purple-600 text-white py-2 px-4 rounded-lg font-medium">
              01:00 PM - 03:00 PM
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative z-10 px-6">
          <p className="text-gray-300 mb-4">
            Learn how businesses are leveraging AI, personalization, and omnichannel approaches to
            stay ahead in the competitive digital landscape.
          </p>
          <p className="text-gray-300">
            Click on the <span className="font-bold">“Watch Replay”</span> button to gain valuable
            insights and stay updated on the future of digital marketing.
          </p>
        </div>
        {/* Expanding Gradient Background to Cover Full Width */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-purple-700 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
};

export default WebinarDetails;




