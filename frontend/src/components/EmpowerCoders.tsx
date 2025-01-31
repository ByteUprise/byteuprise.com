"use client";
import React from "react";
import { useState, MouseEvent } from "react";
const EmpowerCoders = () => {
  const [hover, setHover] = useState(false);
  const [glowStyle, setGlowStyle] = useState({});
<<<<<<< Updated upstream
    
      const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        setGlowStyle({
          background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 40%)`,
          transition: 'background 0.1s ease-out',
          transform: 'scale(1.02)',
        });
      };
  return (
    <section className='mb-16 px-4 md:m-10'>
    <div
      className="max-w-8xl  lg:h-[600px] text-2xl bg-zinc-950 flex flex-col lg:flex-row  items-center rounded-[35px]  border-2 border-solid border-purple-800 shadow-lg  md:p-16 relative mt-[100px] "
      style={{
        ...glowStyle,
        border: '1px solid #8c52FF',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
    >
      {/* Top Section */}
      <div className="mb-10 px-2">
        <h3 className="text-purple-400 text-2xl  m-2 md:m-0 md:mb-6 uppercase font-bold">
          Who are We
        </h3>
        <h1 className="text-white text-4xl lg:text-5xl mb-10 font-bold mt-2">
          Empowering Coders, <br /> Enabling Dreams
        </h1>
        <p className="text-gray-300 lg:text-lg mt-4 mb-2">
          Unveil the essence of ByteUprise: a community-driven platform
          <br></br> dedicated to empowering coders of all levels. Discover
          who we are and how we’re shaping the future of coding education.
        </p>
        <button
          className="border-[1.5px] border-[#8357DA] border-solid  rounded-full text-white px-5 md:text-xl font-bold py-2 mr-6  mt-12 hover:bg-[#8357DA] hover:text-white transition-all duration-300  bg-[#8357DA]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Lets Connect<span className="ml-2 text-xl">&rarr;</span>
          <i
            className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
              }`}
          />
        </button>
      </div>

      {/* Features Section */}
      <div className=" lg:ml-8">
        {/* Feature 1 */}
        <div className="flex flex-col items-start">
          <div className="w-12 h-12 border-white-500 text-black flex items-center justify-center rounded-full ml-2">
            <span className="text-2xl">🚀</span>
          </div>
          <div className="ml-4 mt-4">
            <h3 className="text-white font-semibold text-lg">
              Grow: Elevate Your Career
            </h3>
            <p className="text-gray-300 mt-2">
              Climb with ByteUprise Grow. Upskill through ByteUprise and
              achieve career success.
            </p>
          </div>
=======

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setGlowStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 40%)`,
      transition: "background 0.1s ease-out",
      transform: "scale(1.02)",
    });
  };
  return (
    <section className="mb-16 px-4 md:m-10">
      <div
        className="max-w-8xl  lg:h-[600px] text-2xl bg-zinc-950 flex flex-col lg:flex-row  items-center rounded-[35px]  border-2 border-solid border-purple-800 shadow-lg  md:p-16 relative mt-[100px] "
        style={{
          ...glowStyle,
          border: "1px solid #8c52FF",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlowStyle({ transform: "scale(1)" })}
      >
        {/* Top Section */}
        <div className="mb-10 px-2">
          <h3 className="text-purple-400 text-2xl  m-2 md:m-0 md:mb-6 uppercase font-bold">
            Who are We
          </h3>
          <h1 className="text-white text-4xl lg:text-5xl mb-10 font-bold mt-2">
            Inspiring Innovation, <br /> Transforming Futures
          </h1>
          <p className="text-gray-300 lg:text-lg mt-4 mb-2">
            Unveil the essence of ByteUprise: a community-driven platform
            <br></br> dedicated to empowering coders of all levels. Discover who
            we are and how we’re shaping the future of coding education.
          </p>
          <button
            className="border-[1.5px] border-[#8357DA] border-solid  rounded-full text-white px-5 md:text-xl font-bold py-2 mr-6  mt-12 hover:bg-[#8357DA] hover:text-white transition-all duration-300  bg-[#8357DA]"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Lets Connect<span className="ml-2 text-xl">&rarr;</span>
            <i
              className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
              }`}
            />
          </button>
>>>>>>> Stashed changes
        </div>

        {/* Features Section */}
        <div className=" lg:ml-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-start">
            <div className="w-12 h-12 border-white-500 text-black flex items-center justify-center rounded-full ml-2">
              <span className="text-2xl">🚀</span>
            </div>
            <div className="ml-4 mt-4">
              <h3 className="text-white font-semibold text-lg">
                Achieve: Reach New Heights
              </h3>
              <p className="text-gray-300 mt-2">
                Advance with ByteUprise Achieve. Enhance your skills and unlock
                new career opportunities.
              </p>
            </div>
          </div>
<<<<<<< Updated upstream
          <div className="ml-4 md:mt-4">
            <h3 className="text-white font-semibold text-lg">
              Grow: Elevate Your Career
            </h3>
            <p className="text-gray-300 mt-2">
              Climb with ByteUprise Grow. Upskill through ByteUprise and
              achieve career success.
            </p>
=======

          {/* Feature 2 */}
          <div className="flex flex-col items-start mt-8">
            <div className="w-12 h-12 text-black border-white-500 flex items-center justify-center rounded-full ml-2">
              <span className="text-2xl">📚</span>
            </div>
            <div className="ml-4 md:mt-4">
              <h3 className="text-white font-semibold text-lg">
                Grow: Elevate Your Career
              </h3>
              <p className="text-gray-300 mt-2">
                Climb with ByteUprise Grow. Upskill through ByteUprise and
                achieve career success.
              </p>
            </div>
>>>>>>> Stashed changes
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpowerCoders;
