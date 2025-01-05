import React from 'react';

const FutureBusinessPage = () => {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="rounded-3xl border border-purple-600/20 bg-[#0A0A0A] p-8 max-w-6xl mx-auto">
        <h1 className="text-white text-4xl font-bold mb-10">
          Shaping the Future of Business
        </h1>

        {/* Main Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="relative h-[400px] bg-purple-900/20 rounded-2xl overflow-hidden">
            <img 
              src="/frontend/src/assets/images/s1.jpg"
              alt="Featured"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="bg-[#111111] p-6 rounded-2xl">
            <span className="text-gray-400 text-sm">Stories</span>
            <h2 className="text-white text-2xl font-bold mt-2">
              Empowering Businesses with ByteUprise Innovation
            </h2>
            <p className="text-gray-400 mt-4 mb-4 text-sm">
              Welcome to ByteUprise, your ultimate destination for innovative tech solutions. At ByteUprise, we're dedicated to reshaping the business landscape, delivering unparalleled solutions, and excelling with practical partnership, creating a dynamic environment.
            </p>
            <button className="text-purple-400 hover:text-purple-300 text-sm">
              Read more →
            </button>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StoryCard 
            title="How Did ByteUprise Start?"
            imagePath="frontend\src\assets\images\s1.jpg"
          />
          <StoryCard 
            title="Our Industry Focus"
            imagePath="frontend\src\assets\images\s2.jpg"
          />
          <StoryCard 
            title="Our Services"
            imagePath="frontend\src\assets\images\s3.jpg"
          />
        </div>
      </div>
    </div>
  );
};

const StoryCard = ({ title, imagePath }) => (
  <div className="bg-[#111111] rounded-2xl overflow-hidden">
    <div className="h-48 w-full relative">
      <img 
        src={imagePath}
        alt={title}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-4">
      <span className="text-gray-400 text-sm">Stories</span>
      <h3 className="text-white text-lg font-semibold mt-2 mb-3">{title}</h3>
      <button className="text-purple-400 hover:text-purple-300 text-sm">
        Read more →
      </button>
    </div>
  </div>
);

export default FutureBusinessPage;