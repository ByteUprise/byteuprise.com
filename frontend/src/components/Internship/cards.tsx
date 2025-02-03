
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
    <div className="max-w-6xl mx-auto mt-12 overflow-hidden ">
      {/* Infinite scrolling container */}
      <div ref={containerRef} className="relative">
        <div className="scroll-container flex overflow-x-hidden justify-between gap-6 ">
          {duplicatedCards.map((card, index) => (
            <div
              key={index}
              className="flex-shrink-0  flex flex-row  justify-between w-[1000px] h-[350px] rounded-xl mx-auto overflow-hidden bg-zinc-950 shadow-lg border border-purple-700 relative "
            >
              {/* Left Content */}
              <div className="p-8 text-left w-[960px]">
                <h2 className="text-purple-400 text-3xl font-semibold">
                  {card.title}
                </h2>
                <p className="text-white-300 mt-4">{card.description}</p>
                <button className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-[#8357DA] px-5 text-2xs pb-2 mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300 text-center">
                  Apply Now <span className="ml-2 text-xl">&rarr;</span>
                </button>
              </div>

              {/* Right Image */}
              <div className="relative">
                <Image
                  src={card.imageSrc}
                  alt={card.altText}
                  className="h-[300px] w-[500px] mt-6 mr-8 object-cover"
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

