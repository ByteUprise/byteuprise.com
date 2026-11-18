"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// DRAFT rebuild (17 Nov 2026): two-journey hero.
// No "10,000+ students" claim, no avatar strip of unverified people,
// no links to the old price plans or InternshipDomain pages.
// Step 2 (18 Nov 2026): hero no longer fills the screen; right column is
// one strong photo (Pexels stock, labelled) instead of a checklist card —
// the checklist facts live in the internship section below.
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
    <main className="px-5 pb-16 pt-28 sm:px-8 md:px-8 md:pt-32">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 text-center lg:flex-row lg:text-left">
        <section className="flex-1">
          <p className="mb-6 inline-block rounded-full border border-[#8357DA] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#A78BFA] sm:text-sm">
            Pune, India · Internships + Services
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Build your skills. Bring your business ideas to life.
          </h1>
          <p className="mt-6 text-lg text-gray-400 sm:text-xl">
            Explore free AI Full Stack internships, or work with ByteUprise
            on websites, software and AI solutions for your business.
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

        <figure className="w-full max-w-md flex-1">
          <Image
            src="https://images.pexels.com/photos/4622108/pexels-photo-4622108.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Three students in blazers studying together with a laptop and books on a campus lawn"
            width={1200}
            height={800}
            priority
            sizes="(max-width: 1024px) 100vw, 448px"
            className="w-full rounded-2xl border border-[#8357DA]/40"
          />
          <figcaption className="mt-2 text-sm text-gray-500">
            Students studying together on campus — stock photo, not
            ByteUprise interns.
          </figcaption>
        </figure>
      </div>
    </main>
  );
}
