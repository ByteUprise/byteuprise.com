import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

const ByteUpriseNews = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  const news = [
    {
      date: "26th December, 2024",
      content: "At ByteUprise, we're a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., UX/UI design, software development].",
      image: "/api/placeholder/400/200"
    },
    {
      date: "25th December, 2024",
      content: "Launching new innovative solutions for enterprise clients.",
      image: "/api/placeholder/400/200"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % news.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-white text-4xl font-bold text-center mb-8">
          ByteUprise news
        </h1>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-6">
            {/* Main News Card */}
            <div className="rounded-3xl border border-purple-600/20 bg-black/90 p-6 overflow-hidden">
              <div className="flex gap-6 items-center">
                <div className="w-48 h-32 overflow-hidden rounded-xl">
                  <img
                    src={news[activeSlide].image}
                    alt="News"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-gray-400 text-sm mb-2">
                    {news[activeSlide].date}
                  </div>
                  <p className="text-white">
                    {news[activeSlide].content}
                  </p>
                </div>
              </div>
            </div>

            {/* Side Card */}
            <div 
              className="rounded-3xl border border-purple-600/20 bg-black/90 p-6 cursor-pointer hover:bg-gray-900/20 transition-all"
              onClick={() => setActiveSlide((activeSlide + 1) % news.length)}
            >
              <div className="h-32 w-full rounded-xl overflow-hidden">
                <img
                  src={news[(activeSlide + 1) % news.length].image}
                  alt="Next news"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Navigation Button */}
          <button 
            className="absolute -right-4 top-1/2 -translate-y-1/2 bg-gray-800 p-2 rounded-full"
            onClick={() => setActiveSlide((activeSlide + 1) % news.length)}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
  </div>
  );
};

export default ByteUpriseNews;