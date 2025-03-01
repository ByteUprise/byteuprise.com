"use client";

import Footer from "@/components/footer";
import { useState, useRef } from "react";
import Header from "@/components/Header/Header";
import { ArrowLeft, Play, Pause } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div>
        <Header/>
      </div>
      <div className=" border border-[#8C52FF]  w-1/2 mx-40 ">
        <hr />
      </div>
      {/* Back Navigation */}
      <nav className="mt-6 mx-16 p-6">
        <Link href="#" className="flex items-center gap-2 text-[#8C25FF] hover:text-purple-300 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4 mt-16" />
          <span className="mt-16">Back to Customer Stories</span>
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="pl-9 pr-6 md:pl-24">
        <div className="max-w-4xl">
          <h1 className="text-[40px] text-center md:text-left md:text-5xl lg:text-6xl font-light leading-tight mb-4 ">
            Design agency Nietzsche manages clients and projects in one place with ByteUprise
          </h1>
          <p className="text-white mb-8 space-y-3 pt-3 text-center md:text-left">Updated on: January 6, 2025</p>

          {/* Company Info Card */}
          <div className="bg-black rounded-xl p-6 mb-12  border border-[#8C25FF] outline-2">
            <dl className="space-y-4">
              <div>
                <dt >Company name</dt>
                <dd className="text-[#969696]">Nietzsche</dd>
              </div>
              <div>
                <dt >Industry</dt>
                <dd className="text-[#969696]">Design</dd>
              </div>
              <div>
                <dt >Size</dt>
                <dd className="text-[#969696]">11-50</dd>
              </div>
              <div className="pt-4">
                <p className="text-[#969696] leading-relaxed">
                  Founded in 2017, Nietzsche is a creative agency specializing in website design, branding and marketing
                  solutions for businesses and personal brands seeking to elevate their online presence.
                  We spoke with their co-founders, Bobby Barrett and Jillian McTigue, about why they chose
                  Bonsai&apos;s all-in-one platform to manage clients and projects from onboarding
                  all the way through to billing.
                </p>
              </div>
            </dl>
          </div>

          {/* Video Section */}
          <div className="relative aspect-video bg-[#4834C9] rounded-xl mb-12">
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
              src="/video.mp4"
              width={50}
              height={50}
              
            />
            
            {/* Overlay with Logo and Play Button */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="flex flex-col items-center gap-4">
                <div className="w-48">
                  <Image
                    src="/Video Element Logo.png"
                    alt="Nietzsche Logo"
                    className="w-full"
                    width={20}
                    height={20}
                  />
                </div>
                <button 
                  onClick={togglePlayPause}
                  className="bg-white rounded-full p-4 hover:bg-gray-100 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-[#4834C9]" />
                  ) : (
                    <Play className="w-8 h-8 text-[#4834C9]" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-12 mb-12">
            <div className="text-4xl text-white">
              <h2>From Asana and Harvest To Nietzsche</h2>
            </div>
            <p className="text-[#969696] leading-relaxed">
              Before adopting Nietzsche, Mason&apos;s team was overwhelmed by the number of tools they used to manage their operations.
              They relied on Asana for project management, Harvest for time tracking, Stripe for recurring client billing,
              and other tools like Adobe Sign and Calendly.
            </p>

            <p className="text-[#969696] leading-relaxed">
              This patchwork of solutions made their workflow complex and time-consuming. The team found themselves spending
              valuable time managing these tools and extending themselves to still give their clients and work the time they deserve.
            </p>

            <div className="text-4xl text-white">
              <h2>Managing clients and projects in one place</h2>
            </div>

            <p className="text-[#969696] leading-relaxed">
              Mason&apos;s team looked for a more streamlined approach and chose Nietzsche for its ability to consolidate multiple functions
              under one roof. Nietzsche allowed them to manage client onboarding, create proposals, track projects,
              and handle billing seamlessly.
            </p>

            <p className="text-[#969696] leading-relaxed">
              This transition not only simplified their operations but also enabled them to convert leads into working clients more quickly.
            </p>

            <div className="text-4xl text-white" >
              <h2>Enhanced Project Management and effieciency</h2>
            </div>

            <p className="text-[#969696] leading-relaxed">
              With Nietzsche, Mason&apos;s team can templatize tasks, making project setup faster and more consistent. They track project
              progress against budgets for managing both fixed-price and time-and-materials projects. For ongoing clients,
              Nietzsche facilitates tracking retained hours and automates the billing process.
            </p>

            <div className="text-4xl text-white">
              <h2>Improved cleint and team coordination</h2>
            </div>

            <p className="text-[#969696] leading-relaxed">
              Nietzsche&apos;s integrated features allows Mason&apos;s team to manage client interactions and internal operations more
              effectively. With the CRM capabilities they can easily track client details, project status, and financial information.
            </p>

            <p className="text-[#969696] leading-relaxed">
              Team members are quickly onboarded and get access to all necessary tools without juggling multiple logins,
              making managing and growing their business easier than ever.
            </p>
          </div>
        </div>
      </div>
      <div>
        <Footer/>
      </div>
    </main>
  );
}