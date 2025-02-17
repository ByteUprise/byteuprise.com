
"use client";
import React from "react";
import Image from "next/image";
import { useRef, useEffect } from "react";

const Card: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      title: "Web Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/code.png",
      altText: "Web Development",
    },
    {
      title: "Software Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/software.jpg",
      altText: "Software Development",
    },
    {
            title: "Android Development",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/Android.png", // Add image URL
            altText: "Android Development",
          },
          {
            title: "Machine Learning",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/machine.jpg", // Add image URL
            altText: "Machine Learning",
          },
          {
            title: "Data Science",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/data.jpg", // Add image URL
            altText: "Data Science",
          },
          {
            title: "Java Programming",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/java.jpg", // Add image URL
            altText: "Java Programming",
          },
          {
            title: "Cyber Security",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/cyber.avif", // Add image URL
            altText: "Cyber Security",
          },
          {
            title: "Python Programming",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/python.jpg", // Add image URL
            altText: "Python Programming",
          },
          {
            title: "UI/UX Designing",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/UIUX.jpg", // Add image URL
            altText: "UI/UX Designing",
          },
          {
            title: "Artificial Intelligence",
            description:
              "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
            imageSrc: "/AI.jpg", // Add image URL
            altText: "Artificial Intelligence",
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
              <div className="p-4 md:p-8 text-left  md:w-[960px]">
                <h2 className="hidden md:block text-[#8C52FF] text-2xl md:text-3xl font-semibold">
                  {card.title}
                </h2>
                <p className="text-white-300 mt-2 text-[16px] md:mt-4">{card.description}</p>
                <button className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-[#8357DA] px-5 text-2xs pb-2 mt-2 md:mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300 text-center">
                  Apply Now <span className="ml-2 text-xl">&rarr;</span>
                </button>
              </div>

              {/* Right Image */}
              <div className="md:relative px-4">
              <h2 className="md:hidden block text-[#8C52FF] text-[28px] md:text-3xl font-semibold mb-4">
                  {card.title}
                </h2>
                <Image
                  src={card.imageSrc}
                  alt={card.altText}
                  className="h-[150px] md:h-[300px] md:w-[500px] md:mt-6 rounded-2xl mr-8 object-cover"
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

