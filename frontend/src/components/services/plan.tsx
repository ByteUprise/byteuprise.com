'use client';

import React, { useState } from 'react';

const Plan = () => {
  const [activeTab, setActiveTab] = useState('WEB DEVELOPMENT');

  const tabs = [
    'WEB DEVELOPMENT',
    'SOFTWARE DEVELOPMENT',
    'APP DEVELOPMENT',
    'MACHINE LEARNING',
    'VIEW ALL',
  ];

  const plans = [
    {
      title: 'ByteStart Plan',
      description: 'A short-term program ideal for gaining basic exposure and hands-on experience in specific domains.',
      duration: '1 month',
      features: [
        'All analytics features',
        'Up to 250,000 tracked visits',
        'Normal support',
        'Normal Projects',
      ],
    },
    {
      title: 'ByteBoost Plan',
      description: 'A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship.',
      duration: '6 month',
      features: [
        'All analytics features',
        'Up to 250,000 tracked visits',
        'Normal support',
        'Live Projects',
      ],
    },
    {
      title: 'BytePro Plan',
      description: 'A medium-term internship offering a more in-depth learning experience, including real-world projects.',
      duration: '3 month',
      features: [
        'All analytics features',
        'Up to 250,000 tracked visits',
        'Normal support',
        'Live Projects',
      ],
    },
  ];

  return (
    <section>
      <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
        {/* Tabs */}
        <div className="flex justify-center">
          <div className="bg-gray-900/50 p-2 md:rounded-full rounded-xl flex flex-col md:flex-row gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeTab === tab
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 bg-gray-900/30 border shadow-lg transition-transform ${
                index === 1
                  ? 'border-purple-500 bg-gradient-to-br from-transparent to-purple-700'
                  : 'border-gray-800'
              }`}
            >
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">{plan.title}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>

                <div className="py-4">
                  <span className="text-4xl font-bold text-white">
                    {plan.duration}
                  </span>
                  <span className="text-white-400 ml-2">Internship</span>
                </div>

                <div className="space-y-2">
                  <p className="text-white font-medium">What's included</p>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-white-400">
                        <span className="mr-2">✔</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3 rounded-full font-medium ${
                    index === 1
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : 'border border-solid border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white'
                  }`}
                >
                  Let's Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plan;