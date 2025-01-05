import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const BusinessFeatures = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const features = [
    {
      title: "ERP Solution: Streamline Your Business Operations",
      content: "Comprehensive ERP system details..."
    },
    {
      title: "Customer Support (Coming Soon): Revolutionizing Customer Interaction",
      content: "Advanced customer support features..."
    },
    {
      title: "AI Solutions (Coming Soon): Unlock the Power of Artificial Intelligence",
      content: "AI-powered capabilities..."
    },
    {
      title: "Ride Sharing",
      content: "Ride sharing platform details..."
    },
    {
      title: "MedBot",
      content: "Medical assistance bot features..."
    },
    {
      title: "More",
      content: "Additional services and features..."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Empowering Businesses With ByteUprise Innovation
        </h1>
        <p className="text-gray-300 text-center mb-12 max-w-4xl mx-auto">
          Discover our cutting-edge solutions designed to streamline operations, enhance customer experiences, and drive growth. From ERP systems to AI-powered support, ByteUprise is your partner in shaping the future of business.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="border border-purple-500 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full p-4 flex justify-between items-center hover:bg-purple-900/30 transition-colors"
                >
                  <span>{feature.title}</span>
                  <ChevronDown
                    className={`transform transition-transform ${
                      activeIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeIndex === index && (
                  <div className="p-4 bg-purple-900/20">
                    {feature.content}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-gray-900 p-6 rounded-lg border border-purple-500">
            <img
              src="dashboardprievw.jpg"
              alt="Dashboard Preview"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessFeatures;