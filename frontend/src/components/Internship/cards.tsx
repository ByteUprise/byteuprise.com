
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
        "kickstart your career with the ByteUprise Web Development Internship! Gain hands-on experience in frontend and backend development, working with HTML, CSS, JavaScript, React, and more. Learn to build responsive, user-friendly websites and dynamic web applications. Collaborate with industry experts, work on real-world projects, and sharpen your coding skills.",
      imageSrc: "/code.png",
      altText: "Web Development",
    },
    {
      title: "Software Development",
      description:
        "Start your journey in software development with our hands-on internship at ByteUprise! Learn to build web and mobile apps using Python, Java, and JavaScript. Work on real projects, improve your coding skills, and get guidance from experts. Gain the experience you need to start your career in software development.",
      imageSrc: "/software.jpg",
      altText: "Software Development",
    },
    {
            title: "Android Development",
            description:
              "Start your Android development journey with our internship at ByteUprise! You'll get hands-on experience building mobile apps using Java, Kotlin, and Android Studio. Work on real projects, improve your coding skills, and learn from expert mentors. It's the perfect opportunity to grow your skills and kickstart your career in app development!",
            imageSrc: "/Android.png", // Add image URL
            altText: "Android Development",
          },
          {
            title: "Machine Learning",
            description:
              "Start your journey in machine learning with our hands-on internship at ByteUprise! Learn to build AI-powered models using Python, TensorFlow, and scikit-learn. Work on real projects, improve your coding skills, and get expert guidance. Gain the experience you need to start your career in AI and data science.",
            imageSrc: "/machine.jpg", // Add image URL
            altText: "Machine Learning",
          },
          {
            title: "Data Science",
            description:
              "Begin your journey in data science with our hands-on internship at ByteUprise! Learn to analyze data, build predictive models, and work with Python, SQL, Pandas, and machine learning tools. Get real-world experience, improve your coding skills, and receive expert guidance. Gain the knowledge you need to succeed in data analytics and AI.",
            imageSrc: "/data.jpg", // Add image URL
            altText: "Data Science",
          },
          {
            title: "Java Programming",
            description:
              "Learn Java programming and create robust, secure, and scalable applications. Master core concepts like object-oriented programming (OOP), Java frameworks, and backend development. Java is widely used in web development, mobile apps, and enterprise solutions. Stay ahead with the latest Java updates and best practices",
            imageSrc: "/java.jpg", // Add image URL
            altText: "Java Programming",
          },
          {
            title: "Cyber Security",
            description:
              "Step into the fast-paced world of cybersecurity with our hands-on internship! Learn how to protect digital assets, mitigate cyber threats, and master the latest cyber defense strategies. Work alongside industry experts, gain real-world experience, and build the skills needed to thrive in the ever-evolving field of ethical hacking, threat analysis, and information security.",
            imageSrc: "/cyber.avif", // Add image URL
            altText: "Cyber Security",
          },
          {
            title: "Python Programming",
            description:
              "Take your Python programming skills to the next level with our immersive internship! Get hands-on experience in software development, automation, web development, and data science. Work on real-world projects, collaborate with industry professionals, and master the skills needed for a thriving career in tech, AI, and machine learning.Start your journey toward becoming a Python expert today",
            imageSrc: "/python.jpg", // Add image URL
            altText: "Python Programming",
          },
          {
            title: "UI/UX Designing",
            description:
              "Join our UI/UX Design internship and bring your creativity to life! Learn by doing gain experience in user research, wireframing, prototyping, and interactive design. Work on real projects, collaborate with experts, and build the skills to create user-friendly digital experiences.",
            imageSrc: "/UIUX.jpg", // Add image URL
            altText: "UI/UX Designing",
          },
          {
            title: "Artificial Intelligence",
            description:
              "Explore the power of Artificial Intelligence (AI) and how it’s changing the world. Learn about machine learning, deep learning, automation, and AI-driven solutions. AI is shaping industries like healthcare, finance, and technology with smart innovations. Stay ahead with the latest AI trends and applications. Discover how AI technology can create a smarter future! ",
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

