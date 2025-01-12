import React from 'react';
import Image from "next/image";



const cards = [
    {
      title: "Web Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/code.png", // Add image URL
      altText: "Web Development",
    },
    {
      title: "Software Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/software.jpg", // Add image URL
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
  ];

const card: React.FC = () => {


return (
  <div className="max-w-5xl mx-auto mt-12 overflow-x-scroll scrollbar-hide">
            <div className="flex space-x-6">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[350px] flex flex-row lg:w-[1000px] lg:h-[350px] rounded-xl mx-auto overflow-hidden bg-zinc-950 shadow-lg border border-purple-700 relative"
                >
                  {/* Left Content */}
                  <div className="p-8 text-left w-[960px]">
                    <h2 className="text-purple-400 text-2xl font-semibold">
                      {card.title}
                    </h2>
                    <p className="text-white-300 mt-4">{card.description}</p>
                    <button className="border-[1.5px] border-[#8357DA] border-solid rounded-xl text-[#8357DA] px-5 text-xs py-2 mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300">
                      Apply Now <span className="ml-2 text-xl">&rarr;</span>
                     
                    </button>
                  </div>
  
                  {/* Right Image */}
                  <div className="relative">
                    <Image
                      src={card.imageSrc}
                      alt={card.altText}
                      className=" h-[300px] w-[500px] mt-6 mr-8  object-cover"
                      width={800}
                      height={700}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          
);
};
export default card;