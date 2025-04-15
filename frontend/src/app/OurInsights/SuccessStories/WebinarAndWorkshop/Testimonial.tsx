"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

const data = [
  {
    id: 1,
    img: "/Q1.jpg",
    name: "Aarav Sharma",
    description:
      'The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success.',
    rating: "/images/rating.png",
  },

  {
    id: 2,
    img: "/Q2.jpg",
    name: "Vikram Joshi",
    description:
      'The session was incredibly insightful and engaging. The practical examples shared made it easy to understand and apply the concepts.',
    rating: "/images/rating.png",
  },

  {
    id: 3,
    img: "/Q3.jpg",
    
    name: "Neha Iyer",
    description:
      'An excellent webinar with a well-structured approach. It provided deep insights and valuable strategies that I can implement right away. A must-attend for marketers!',
    rating: "/images/rating.png",
  },
  {
    id: 4,
    img: "/Q4.jpg",
    name: "Ishita Verma",
    description:
      'I loved the interactive nature of the workshop. The speakers shared real-world case studies that helped bridge the gap between theory and practice. Truly worth attending',
    rating: "/images/rating.png",
  },
  {
    id: 5,
    img: "/Q5.jpg",
    name: "Aarav Sharma",
    description:
      'The workshop exceeded my expectations! It covered everything from beginner to advanced strategies, making it beneficial for all experience levels. Looking forward to more sessions like this.',
    rating: "/images/rating.png",
  },
  {
    id: 6,
    img: "/Q6.jpg",
    name: "Aditya Jadhav",
    description:
      'This webinar was a game-changer! The insights were practical, easy to follow, and incredibly valuable. I walked away with actionable strategies that I can apply immediately. Highly recommended!',
    rating: "/images/rating.png",
  },
];

const Testimonial = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 1;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="px-2 md:px-16 py-20 bg-black">
      <h1 className="text-white text-center lg:text-[50px] md:text-[50px] text-[32px] font-bold mb-16">
        Testimonials
      </h1>
      <div className="relative ">
        <div className="flex gap-6 overflow-x-hidden" ref={scrollContainerRef}>
          {[...data, ...data].map((item, index) => (
            <div
              key={index}
              className=" flex-shrink-0 w-[350px] h-[400px] gap-6 border border-[white]  rounded-[20px] bg-custom-gradient-2 hover:bg-custom-gradient overflow-hidden shadow-lg"
            >
              <div className="flex pt-5 gap-5">
              <div className="ml-5">
                  <Image
                    src={item.img}
                    alt={item.name}
                    height={80}
                    width={80}
                    
                    className="rounded-full object-cover"
                  
                  />
                </div>
                <div>
                  <p className="text-white pt-7 text-xl ">{item.name}</p>
                </div>
              </div>
              <p className="text-white pl-5 pt-6 text-lg ">
                {item.description}
              </p>
              <div className="flex justify-center mt-8 ml-5">
                <Image src={item.rating} height={150} width={150} alt="rating" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
