"use client";
import Link from "next/link";
import React from "react";
import { useState, MouseEvent } from "react";
import Link from 'next/link';
const EmpowerCoders = () => {
  const [hover, setHover] = useState(false);
  const [glowStyle, setGlowStyle] = useState({});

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
    <section className="mb-16 px-[20px] md:px-[105px] md:my-10">
      <div
        className="max-w-8xl  lg:h-[600px] text-2xl bg-zinc-950 flex flex-col lg:flex-row  items-center rounded-[35px]  border-2 border-solid border-purple-800 shadow-lg  p-2 md:p-16 relative mt-[100px] "
        style={{
          ...glowStyle,
          border: "1px solid #8c52FF",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlowStyle({ transform: "scale(1)" })}
      >
        {/* Top Section */}
        <div className="mb-10 px-4 py-4">
          <h3 className="text-purple-400 text-[28px] md:text-left text-center md:text-2xl  m-2 md:m-0 md:mb-6 uppercase font-bold">
            Who are We
          </h3>
          <h1 className="text-white md:text-left text-center text-[28px] md:text-4xl lg:text-5xl mb-10 font-bold mt-2">
          Empowering Innovation, <br /> Shaping Future Success
          </h1>
          <p className="text-gray-300 text-[16px] lg:text-lg mt-4 mb-2">
          Welcome to ByteUprise! We&apos;re dedicated to empowering individuals, fostering innovation, and driving positive change. At ByteUprise, we believe learning should be accessible, engaging, and truly transformative.
            <br className="hidden md:block"></br>  ByteUprise is a 
            self paced platform purpose-built for coders of every level to come together and build a community.
          </p>
<<<<<<< HEAD
          <Link href="/letsConnect">
=======
          <Link href='/letsConnect'>
>>>>>>> b45fac5ffe246af82acfe95338826756ddb73a45
          <button
            className="border-[1.5px] border-[#8357DA] border-solid  ml-16 md:ml-0 rounded-full text-white px-5 text-lg md:text-xl font-bold py-2 mr-6  mt-12 hover:bg-[#8357DA] hover:text-white transition-all duration-300  bg-[#8357DA]"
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
          </Link>
        </div>
        <div className="block md:hidden bg-[#8c52FF] h-[2px] w-full mx-auto"></div> 
        {/* Features Section */}
        <div className=" lg:ml-8">
          {/* Feature 1 */}
          <div className="flex flex-row md:flex-col items-start">
            <div className="w-12 h-12 border-white-500 text-black flex items-center justify-center rounded-full ml-2">
              <span className="text-2xl">🚀</span>
            </div>
            <div className="ml-4 mt-4">
              <h3 className="text-white font-semibold text-lg">
                Achieve: Reach New Heights
              </h3>
              <p className="text-gray-300 text-[16px] mt-2">
                Advance with ByteUprise Achieve. Enhance your skills and unlock
                new career opportunities.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-row md:flex-col items-start mt-8">
            <div className="w-12 h-12 text-black border-white-500 flex md:items-center md:justify-center rounded-full ml-2">
              <span className="text-2xl">📚</span>
            </div>
            <div className="ml-4 md:mt-4">
              <h3 className="text-white font-semibold text-lg">
                Grow: Elevate Your Career
              </h3>
              <p className="text-gray-300 text-[16px] mt-2">
                Climb with ByteUprise Grow. Upskill through ByteUprise and
                achieve career success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpowerCoders;
