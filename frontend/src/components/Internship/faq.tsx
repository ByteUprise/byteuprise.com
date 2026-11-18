"use client";
import React from "react";
import Image from "next/image";
import { useState } from "react";
import { INTERNSHIP_FAQS } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): FAQ answers updated to the free AI Full Stack
// programme — four durations (1 Month / 45 Days / 3 Months / 6 Months),
// proposed batch dates flagged as proposed, no fee, no stipend/job promise.
const Faq = () => {
  const [rotations, setRotations] = useState<boolean[]>(
    INTERNSHIP_FAQS.map(() => false)
  );

  const handleClick = (index: number) => {
    const newRotations = [...rotations];
    newRotations[index] = !newRotations[index];
    setRotations(newRotations);
  };

  return (
    <section className="px-[20px] py-20 md:px-[105px]">
      <p className="text-center text-[32px] text-white lg:text-[60px] md:text-[50px]">
        Any Questions? Answered.
      </p>
      <h2 className="mb-16 text-center font-display text-[32px] font-bold text-white md:text-4xl">
        Frequently asked questions
      </h2>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <div>
          <Image src={"/images/faq.png"} alt="faq" width={550} height={520} />
        </div>
        <div>
          {INTERNSHIP_FAQS.map((item, index) => (
            <div key={index} className="mb-6">
              <details className="group rounded-xl border-2 border-[#8C52FF] bg-black px-4">
                <summary
                  className="flex w-full cursor-pointer list-none items-center justify-between bg-black p-4"
                  onClick={() => handleClick(index)}
                >
                  <span
                    className={`ml-6 font-display text-[16px] font-semibold md:text-xl lg:text-[24px] ${
                      rotations[index] ? "text-[#8C52FF]" : "text-white"
                    }`}
                  >
                    {item.question}
                  </span>
                  <svg
                    width="24"
                    height="14"
                    viewBox="0 0 24 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`${rotations[index] ? "rotate-180" : "rotate-0"}`}
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z"
                      fill="white"
                    />
                  </svg>
                </summary>
                <div className="border-t-2 border-[#8C52FF] bg-black p-4">
                  <p className="mb-6 text-[16px] text-white md:text-xl">{item.answer}</p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
