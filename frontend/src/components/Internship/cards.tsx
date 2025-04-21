
"use client";
import React from "react";
import Image from "next/image";
import { useRef, useEffect } from "react";
import Link from "next/link";

const Card: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      title: "Web Development",
      description:
        "Start your journey in web development with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in web development.",
      imageSrc: "/code.png",
      altText: "Web Development",
      link:"/InternshipDomain/web-development"
    },
    {
      title: "Software Development",
      description:
        "Start your journey in software development with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in software development.",
      imageSrc: "/software.jpg",
      altText: "Software Development",
        link:"/InternshipDomain/software-development"
    },
    {
            title: "Android Development",
            description:
              "Start your journey in android development with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in android development.",
            imageSrc: "/Android.png", // Add image URL
            altText: "Android Development",
              link:"/InternshipDomain/android-development"
          },
          {
            title: "Machine Learning",
            description:
              "Start your journey in machine learning with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in machine learning.",
            imageSrc: "/machine.jpg", // Add image URL
            altText: "Machine Learning",
              link:"/InternshipDomain/machinelearning"
          },
          {
            title: "Data Science",
            description:
              "Start your journey in data science with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in data science .",
            imageSrc: "/data.jpg", // Add image URL
            altText: "Data Science",
              link:"/InternshipDomain/datascience"
          },
          {
            title: "Java Programming",
            description:
              "Start your journey in java programming with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in java programming .",
            imageSrc: "/java.jpg", // Add image URL
            altText: "Java Programming",
              link:"/InternshipDomain/java-programing"
          },
          {
            title: "Cyber Security",
            description:
              "Start your journey in cyber security with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in cyber security.",
            imageSrc: "/cyber.avif", // Add image URL
            altText: "Cyber Security",
              link:"/InternshipDomain/cybersecurity"
          },
          {
            title: "Python Programming",
            description:
              "Start your journey in python programming with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in python programming.",
            imageSrc: "/python.jpg", // Add image URL
            altText: "Python Programming",
              link:"/InternshipDomain/python-programing"
          },
          {
            title: "UI/UX Designing",
            description:
              "Start your journey in UI/UX designing with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in UI/UX designing.",
            imageSrc: "/UIUX.jpg", // Add image URL
            altText: "UI/UX Designing",
              link:"/InternshipDomain/uiux-design"
          },
          {
            title: "Artificial Intelligence",
            description:
              "Start your journey in artificial intelligence with our internship at ByteUprise! Gain hands-on experience working on real-world projects, enhance your skills with industry-standard tools, and receive mentorship from experts. This internship is the perfect opportunity to build your expertise, collaborate with professionals, and kickstart your career in artificial intelligence.",
            imageSrc: "/AI.jpg", // Add image URL
            altText: "Artificial Intelligence",
              link:"/InternshipDomain/ai"
          },
    // Add more cards as needed
  ];

  // Duplicate cards for seamless scrolling
  const duplicatedCards = [...cards, ...cards];

  useEffect(() => {
    const container = containerRef.current;

    if (container) {
      const animationDuration = 90; // Adjust duration (seconds) for slower/faster scrolling

      // Add animation styles dynamically
      const style = document.createElement("style");
      style.innerHTML = `
        @keyframes scrollLoop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .scroll-container {
          display: flex;
          width: max-content;
          animation: scrollLoop ${animationDuration}s linear infinite;
          animation-play-state: running; /* Default state */
        }
        .scroll-container:hover {
          animation-play-state: paused; /* Pause animation on hover */
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.head.removeChild(style); // Clean up styles on component unmount
      };
    }
  }, []);

  return (
    <div className=" md:px-[105px] mt-12 overflow-hidden ">
      {/* Infinite scrolling container */}
      <div ref={containerRef} className="relative">
        <div className="scroll-container flex  overflow-x-hidden justify-between gap-4 md:gap-6 ">
          {duplicatedCards.map((card, index) => (
            <div
              key={index}
              className="flex-shrink-0  flex flex-col-reverse md:flex-row  justify-between w-[372px] md:w-[1000px] h-[515px] md:h-[350px] rounded-xl mx-auto overflow-hidden bg-zinc-950 shadow-lg border border-purple-700 py-6 md:relative "
            >
             {/* Left Content */}
              <div className="p-2 sm:p-4 md:p-8 text-left w-full sm:w-[640px] md:w-[960px] lg:w-[1080px]">
                <h2 className="hidden sm:hidden md:block text-[#8C52FF] text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">
                  {card.title}
                </h2>
                <p className="text-white-300 mt-1 sm:mt-2 md:mt-4 text-sm sm:text-base md:text-[16px]">
                  {card.description}
                </p>
                <Link href={card.link}>
                  <button className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-[#8357DA] px-4 sm:px-5 text-[14px] md:text-[18px] py-1 mt-2 sm:mt-4 md:mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300 text-center">
                    Apply Now <span className="ml-1 sm:ml-2 text-base sm:text-xl">&rarr;</span>
                  </button>
                </Link>
                </div>

              {/* Right Image */}
              <div className="md:relative px-4">
              <h2 className="md:hidden block text-[#8C52FF] text-[28px] md:text-3xl font-semibold mb-4">
                  {card.title}
                </h2>
                <Image
                  src={card.imageSrc}
                  alt={card.altText}
                  className="h-[150px] md:h-[300px] md:w-[500px]  rounded-2xl mr-8 object-cover"
                  width={800}
                  height={700}  
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;

