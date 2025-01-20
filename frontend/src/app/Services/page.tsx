"use client";
import React from "react";
import { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
// import Header from "@/components/Header/Header";
import { Search, UserSearch } from "lucide-react";
import Morquee1 from "@/components/morquee1";

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';


 
export default function Services() {
  const cards = [
    {
      title: "UI/UX Design",
      description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Web Application Development",
      description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Mobile Application Development",
      description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
        title: "E-Commerce Solution",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Custom Software Development",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Digital Marketing & SEO",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "DevOps Services",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Cloud Solutions & Hosting",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "API Development & Integration",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Cybersecurity Services",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Data Analytics & Power BI",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Machine Learning & AI Solutions",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Blockchain Development",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "IT support & Maintenance",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
      {
        title: "Consulting Services",
        description: "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
        image: "/images/service.png",
      },
  ];


  return (
    <main className="bg-black text-white min-h-screen "><br></br>
      {/* Hero Section */}
     
     <section className="mt-8">
      <div className=" max-w-7xl h-[700px] mx-auto bg-[url('/images/image.png')] bg-cover bg-center ">
      <h1 className="text-white text-8xl font-bold pt-[60px] ml-[50px]">Services</h1>
      <p className="pt-8 inter-100  text-gray-300 ml-[50px]">Embark on a transformative journey with ByteUprise Dreams evolve into skills,<br></br>  aspirations flourish into expertise. Join us, where visionary paths converge into<br></br> paths converge into real-world mastery.</p>
      </div>
      <Morquee1/>
     </section>
     
     

      {/* Search Section */}
      <section className="h-screen flex flex-col justify-center items-center bg-black px-5">
  <h1 className="text-5xl font-bold text-center mb-12">Search Courses</h1>
  <div className="flex items-center w-full max-w-lg text-2xl bg-white rounded-full shadow-md">
    {/* Search Icon */}
    <MagnifyingGlassIcon className="h-6 w-8 text-gray-600 ml-4" />
    
    {/* Input Field */}
    <input
      type="text"
      placeholder="Search the course"
      className="flex-1 px-4 py-3 w-full border-none rounded-l-full focus:outline-none focus:ring-2 focus:ring-purple-600"
    />
    
    {/* Search Button */}
    <button className="px-6 py-3 bg-white-600 text-gray-400 font-medium rounded-r-full hover:bg-purple-700 hover:text-gray-300 transition">
      Search
    </button>
  </div>
</section>

    
   {/* Services Grid */}
      <section className="container mx-auto px-4 py-8 ">
        <h1 className="text-5xl font-bold text-center mb-4 text-white">
          Our Popular Courses
        </h1><br></br><br></br><br></br>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800  rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
            >
              <Image
                src={service.image}
                alt={service.title}
                width={500}
                height={100}
                className="w-full h-80 object-cover"
              />
              <div className="p-4 bg-white text-black ">
                <h2 className="text-xl font-bold">{service.title}</h2>
                <p className="mt-2 text-black">{service.description}</p>
                <button className="mt-4 px-10 py-2  border-gray text-purple-600 rounded-full hover:bg-purple-700  transition-transform hover:scale-110 hover:text-white">
                  Explore Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

     {/* Footer */}
      <Footer />
     </main>
 );
}


