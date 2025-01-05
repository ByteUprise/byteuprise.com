import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ContactSection = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleAccordion = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  const items = [
    { id: '1', title: 'Send us your inquiries' },
    { id: '2', title: 'Explore Internship Domains' },
    { id: '3', title: 'For Job Seekers' },
    { id: '4', title: 'News and Media Updates' }
  ];

  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-white text-3xl font-bold text-center mb-12">
        For specific questions, get in touch below
      </h1>
      <div className="max-w-3xl mx-auto space-y-4">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="border border-purple-900 rounded-lg bg-black overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(item.id)}
              className="w-full px-6 py-4 text-white hover:bg-[#111] flex justify-between items-center"
            >
              <span className="text-lg font-medium">{item.title}</span>
              <ChevronDown 
                className={`h-5 w-5 transform transition-transform duration-200 ${
                  openItem === item.id ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openItem === item.id && (
              <div className="px-6 py-4 text-gray-300">
                Content for {item.title}
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
  );
};

export default ContactSection;