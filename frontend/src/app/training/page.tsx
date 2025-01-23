import React from 'react';
import Footer from '@/components/footer'
import Header from '@/components/Header/Header';
import { ArrowRight, } from 'lucide-react';
import GetStartedSection from '@/components/train/start';
const Training = () => {
  return (

    <div className="min-h-screen bg-black text-white">
         <Header />
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-24 py-16 md:py-32">
  <div className="max-w-full md:max-w-3xl mb-12 md:mb-0">
    <h1 className="text-4xl md:text-6xl font-bold mb-4">
      Master Tech Skills
      <br />
      <span className="text-[#8C52FF]">Transform Your Career</span>
    </h1>
    <p className="text-gray-300 mb-10 text-md md:text-xl">
      Industry-leading training programs in Web Development, Data Science, AI,
      and Full Stack Development. Learn from experts and build real-world
      projects.
    </p>
    <div className="flex flex-col md:flex-row gap-6">
      <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 md:px-10 py-4 rounded-full font-semibold">
        Explore Programs
      </button>
      <button className="border border-gray-600 text-white hover:bg-[#8C52FF] hover:border-[#8C52FF] px-6 md:px-10 py-4 rounded-full font-semibold flex items-center gap-3">
        View Curriculum <ArrowRight size={24} />
      </button>
    </div>
  </div>
  <div className="w-full md:w-1/2">
    <img 
      src="images/cute-computer-follow-cursor 1.png" 
      alt="Tech workspace" 
      className="rounded-lg w-full h-80 md:h-[500px] object-cover"
    />
  </div>
</section>


      {/* Programs Section */}
      <section className="px-4 md:px-16 py-16 md:py-32 bg-black">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-purple-500 text-lg md:text-2xl mb-2">Our Programs</h2>
          <h3 className="text-white text-xl md:text-3xl font-bold">Choose Your Learning Path</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Web Development',
              description: 'Master front-end and back-end technologies to build modern web applications.',
              duration: '24 weeks',
              image: 'images/image 15.png'
            },
            {
              title: 'Data Science',
              description: 'Learn to analyze data and build predictive models using cutting-edge tools.',
              duration: '20 weeks',
              image: 'images/image 15 (1).png'
            },
            {
              title: 'Artificial Intelligence',
              description: 'Explore machine learning, deep learning, and neural networks.',
              duration: '28 weeks',
              image: 'images/image 15 (2).png'
            },
            {
              title: 'Full Stack Development',
              description: 'Become proficient in both front-end and back-end development.',
              duration: '32 weeks',
              image: 'images/image 15 (3).png'
            }
          ].map((program, index) => (
            <div key={index} className="relative flex flex-col justify-between bg-black rounded-2xl border border-gray-800 transition-all overflow-hidden bg-gradient-to-br from-transparent to-[#8C52FF]/30 hover:to-[#8C52FF]">
              <img src={program.image} alt={program.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="text-lg md:text-xl font-bold mb-2">{program.title}</h4>
                <p className="text-gray-400 mb-4 text-sm md:text-base">{program.description}</p>
                <div className="text-purple-500 mb-4 flex items-center">
                  <span className="mr-2">⏱️</span> {program.duration}
                </div>
                <button className="w-full text-purple-500 hover:text-gray-800 border border-purple-500 rounded-full py-2 hover:bg-gray-200 active:bg-[#8C52FF]">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-40 py-20 md:py-40 bg-black">
      <div className="text-center mb-12 md:mb-24">
        <h2 className="text-purple-500 text-2xl md:text-4xl mb-6">Features</h2>
        <h3 className="text-white text-3xl md:text-5xl font-bold">Why Choose Our Programs</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {[
          {
            image: '/images/c1.png', // Path to your image
            title: 'Hands-on Projects',
            description: 'Build real-world projects to apply your knowledge and build portfolio'
          },
          {
            image: '/images/clip path group.png', // Path to your image
            title: 'Expert Instructors',
            description: 'Learn from industry professionals with years of experience'
          },
          {
            image: '/images/clip path group (1).png', // Path to your image
            title: 'Industry-relevant Curriculum',
            description: 'Updated content aligned with current industry demands'
          },
          {
            image: '/images/clip path group (2).png', // Path to your image
            title: 'Career Support',
            description: 'Get guidance for job preparation and placement assistance'
          }
        ].map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center rounded-lg border border-gray-800 transition-all overflow-hidden p-12 md:p-16 mx-auto w-full md:w-[30rem] h-auto md:h-[30rem] hover:shadow-lg"
            style={{
              background: 'linear-gradient(127.46deg, #000000 2.36%, #000000 74.42%, rgba(140, 82, 255, 0.6) 104.87%)',
              borderRadius: '28.88px',
              boxShadow: '0px 3px 3px rgba(0, 0, 0, 0.25)',
              position: 'relative',
            }}
          >
            <div
              className="absolute inset-0 transition-opacity duration-300 opacity-0 hover:opacity-100"
              style={{
                background: 'radial-gradient(circle at bottom right, rgba(140, 82, 255, 0.5), transparent 70%)',
                borderRadius: 'inherit',
                zIndex: 0,
              }}
            ></div>
            <div className="relative z-10 bg-purple-600 p-6 rounded-lg mb-6">
              <img src={feature.image} alt={feature.title} className="w-16 h-16 mx-auto" /> {/* Adjust size as needed */}
            </div>
            <h4 className="relative z-10 text-xl md:text-2xl font-bold mb-4 text-white text-center">{feature.title}</h4>
            <p className="relative z-10 text-gray-400 text-center text-base md:text-lg">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
      {/* Get Started Section */}
      <GetStartedSection />

      {/* Call to Action */}
      <Footer />
    </div>
    
  );
};

export default Training;