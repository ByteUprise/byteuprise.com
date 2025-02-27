"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

const data = [
  {
    id: 1,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
    rating: "/images/rating.png",
  },

  {
    id: 2,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
    rating: "/images/rating.png",
  },

  {
    id: 3,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
    rating: "/images/rating.png",
  },
  {
    id: 4,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
    rating: "/images/rating.png",
  },
  {
    id: 5,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
    rating: "/images/rating.png",
  },
  {
    id: 6,
    img: "/images/user.png",
    name: "Henry Arthur",
    description:
      '"The webinar was informative engaging and full of practical insights, making it valuable for all skills levels. it provide clear explaination and actionable startegies for digital marketing success"',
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
      <h1 className="text-white text-center text-4xl font-bold mb-16">
        Testimonials
      </h1>
      <div className="relative ">
        <div className="flex gap-6 overflow-x-hidden" ref={scrollContainerRef}>
          {[...data, ...data].map((item, index) => (
            <div
              key={index}
              className=" flex-shrink-0 w-[350px] h-[400px] gap-6 border border-[white]  rounded-[30px] bg-custom-gradient-2 hover:bg-custom-gradient overflow-y-hidden"
            >
              <div className="flex pt-5 gap-5">
                <div className=" ml-5 ">
                  <Image src={item.img} alt={item.name} height={80} width={80} />
                </div>
                <div>
                  <p className="text-white pt-7 text-xl ">{item.name}</p>
                </div>
              </div>
              <p className="text-white pl-5 pt-6 text-lg ">
                {item.description}
              </p>
              <div className="mt-8 ml-5">
                <Image src={item.rating} height={150} width={150} alt="image" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
