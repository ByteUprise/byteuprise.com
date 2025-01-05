import React from 'react';
import { Search, UserSearch } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "Real - Time Update",
      description: "With framer template,you can easily get more user data from your website and app."
    },
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "Real - Time Update",
      description: "With framer template,you can easily get more user data from your website and app."
    },
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "Real - Time Update",
      description: "With framer template,you can easily get more user data from your website and app."
    }
  ];

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <span className="px-4 py-1 rounded-full bg-gray-800 text-gray-300 text-sm inline-block">
            Benefits
          </span>
          <h2 className="text-4xl font-bold text-white">
            Experience the key benefits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="rounded-2xl p-6 bg-gradient-to-br from-gray-900/50 to-purple-900/30 backdrop-blur-xl border border-gray-800"
            >
              <div className="space-y-4">
                {benefit.icon}
                <h3 className="text-xl font-medium text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-400">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;