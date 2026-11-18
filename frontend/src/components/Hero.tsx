"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// DRAFT rebuild (17 Nov 2026): two-journey hero.
// No "10,000+ students" claim, no avatar strip of unverified people,
// no links to the old price plans or InternshipDomain pages.
const TECHNOLOGIES: string[] = [
  "WEB DEVELOPMENT",
  "PYTHON",
  "ARTIFICIAL INTELLIGENCE",
  "CYBER SECURITY",
  "MACHINE LEARNING",
];

export default function Hero() {
  const [currentTech, setCurrentTech] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % TECHNOLOGIES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-[85vh] px-4 pb-16 pt-28 sm:px-8 md:px-[95px] md:pt-32">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 text-center lg:flex-row lg:text-left">
        <section className="flex-1">
          <p className="mb-6 inline-block rounded-full border border-[#8357DA] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#A78BFA] sm:text-sm">
            Pune, India · Internships + Services
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            AI and software solutions for growing Indian businesses.
          </h1>
          <p className="mt-6 text-lg text-gray-400 sm:text-xl">
            Websites, AI, mobile apps and custom software — built for startups
            and small businesses. And a{" "}
            <span className="font-semibold text-white">
              free AI Full Stack Internship
            </span>{" "}
            for Indian students who want real, hands-on skills.
          </p>
          <p className="mt-4 text-lg font-semibold text-[#8357DA] transition-all duration-500">
            {TECHNOLOGIES[currentTech]}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/internships"
              className="rounded-full bg-[#8C52FF] px-6 py-3 text-center text-base font-semibold text-white transition-all hover:bg-[#6D28D9]"
            >
              Explore Free Internships
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#8357DA] px-6 py-3 text-center text-base font-semibold text-[#A78BFA] transition-all hover:bg-[#8357DA] hover:text-white"
            >
              Discuss Your Project
            </Link>
          </div>
        </section>

        <section
          aria-hidden="true"
          className="w-full max-w-md flex-1 rounded-3xl border border-[#8357DA]/40 bg-gradient-to-br from-black via-black to-[#2a1650] p-8 text-left"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Free AI Full Stack Internship
          </p>
          <ul className="mt-6 space-y-4 text-gray-200">
            <li className="flex gap-3">
              <span className="text-[#8C52FF]">✓</span>
              <span>Frontend, backend, databases, APIs and AI integration</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#8C52FF]">✓</span>
              <span>1 Month · 45 Days · 3 Months · 6 Months</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#8C52FF]">✓</span>
              <span>100% online — learn from anywhere in India</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#8C52FF]">✓</span>
              <span>Certificate on successful completion</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#8C52FF]">✓</span>
              <span>No fee at any step</span>
            </li>
          </ul>
          <Link
            href="/internships/ai-full-stack"
            className="mt-8 inline-block rounded-full border border-[#8357DA] px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-[#8357DA]"
          >
            See the programme →
          </Link>
        </section>
      </div>
    </main>
  );
}
