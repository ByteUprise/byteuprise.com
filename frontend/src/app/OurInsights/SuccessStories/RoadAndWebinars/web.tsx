import React from "react";

const WebinarDetails = () => {
  return (
    <div className="mx-[20px] md:mx-[105px] mt-16 bg-black">
      <div className="text-white py-6 md:py-12 md:px-12 w-full flex flex-col md:flex-row items-start md:items-center space-x-0 md:space-x-8 border-[1px] border-b-4 border-r-4 border-[#FFFFFF] bg-custom-gradient-2 hover:bg-custom-gradient  ">
        <div className="w-full md:w-1/2 px-6 flex flex-col">
          <h2 className="text-[32px] text-center md:text-left md:text-5xl font-bold mb-4">Webinar Details</h2>
          <p className="text-sm text-gray-400 mt-4 text-center md:text-left">Guest Speaker</p>
          <h3 className="text-lg font-semibold mb-4 text-center md:text-left">Michael Smith</h3>
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-white text-black py-2 px-4 rounded-lg font-bold">Mon 12 March</div>
            <div className="bg-purple-600 text-white py-2 px-4 rounded-lg font-medium">
              01:00 PM - 03:00 PM
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2  px-6">
          <p className="text-gray-300 mb-6 text-[20px] md:text-2xl">
            Learn how businesses are leveraging AI, personalization, and omnichannel approaches to
            stay ahead in the competitive digital landscape.
          </p>
          <p className="text-gray-300 text-[20px] md:text-2xl">
            Click on the <span className="font-bold">“Watch Replay”</span> button to gain valuable
            insights and stay updated on the future of digital marketing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebinarDetails;




