"use client";

import React from "react";

// DRAFT rebuild (17 Nov 2026): "Why ByteUprise" per the rebuild plan.
// The old section ("Real-Time Data Insights / User Behavior Tracking /
// Performance Analytics") described an analytics product ByteUprise does
// not sell, so it is replaced with honest, verifiable points.
const WHY_POINTS = [
  {
    title: "Transparent process",
    description:
      "Scope, timeline and what is included are agreed before work starts — no hidden steps.",
  },
  {
    title: "Responsive websites",
    description:
      "Every site is built mobile-first and tested on real phones, not just desktops.",
  },
  {
    title: "Modern technology",
    description:
      "Next.js, React, Tailwind and current AI tooling — the same stack our interns learn.",
  },
  {
    title: "Focus on Indian students and small businesses",
    description:
      "Affordable, practical work for the people who need it most — students learning skills and small businesses getting online.",
  },
  {
    title: "Post-launch support",
    description:
      "Launch is not the end. We stay available for fixes, updates and questions after go-live.",
  },
];

const Benefits = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-[20px] text-white md:px-[105px]">
      <div className="mb-8">
        <span className="rounded-full border border-gray-700 bg-transparent px-6 py-2 text-lg">
          Why ByteUprise
        </span>
      </div>
      <h2 className="mb-12 text-center font-display text-[32px] font-bold md:text-[50px] lg:text-[60px]">
        Built for students and small businesses
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {WHY_POINTS.map((point) => (
          <div
            key={point.title}
            className="flex flex-col gap-4 rounded-3xl border border-gray-600 bg-gradient-to-br from-black via-black to-purple-950 p-8 transition-all duration-300 hover:to-purple-800"
          >
            <h3 className="text-lg font-semibold md:text-xl">{point.title}</h3>
            <p className="text-[16px] text-gray-300">{point.description}</p>
          </div>
        ))}
        <div className="flex flex-col justify-center gap-4 rounded-3xl border border-[#8C52FF] bg-[#8C52FF]/10 p-8">
          <h3 className="text-lg font-semibold md:text-xl">
            Free AI Full Stack Internship
          </h3>
          <p className="text-[16px] text-gray-300">
            Learn by building real projects — 1 Month, 45 Days, 3 Months or 6
            Months, 100% online, no fee at any step.
          </p>
          <a
            href="/internships"
            className="mt-2 inline-block w-fit rounded-full bg-[#8C52FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#6D28D9]"
          >
            Explore the internship →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
