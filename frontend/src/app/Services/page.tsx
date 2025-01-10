"use client";
import React from "react";
import { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
// import Header from "@/components/Header/Header";
import { Search, UserSearch } from "lucide-react";
import Morquee1 from "@/components/morquee1";


 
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
    <main className="bg-black text-white min-h-screen ">
      {/* Hero Section */}
      <section className="max-w-6xl bg-gradient-to-r from-purple-600 to-purple-700 mx-auto py-2 ">
        <div className=" container mx-auto  px-2 ">
          <h1 className="text-4xl font-bold text-black">Services</h1>
        </div>
      </section>

      <section className="mt-8">
      <div className=" max-w-6xl h-[600px] mx-auto bg-[url('/images/image.png')] bg-cover bg-center ">
      <h1 className="text-white text-4xl font-bold pt-[60px] ml-[50px]">Services</h1>
      <p className="pt-8 inter-100 text-gray-400 ml-[50px]">Embark on a transformative journey with ByteUprise Dreams evolve<br></br> into skills, aspirations flourish into expertise. Join us, where visionary<br></br> paths converge into real-world mastery.</p>

      </div>
     
     </section>
     
     <Morquee1/>
     

     

      {/* Search Section */}
       <section className="container mx-auto px-2 py-6">
        <h2 className="text-2xl font-bold text-center mb-4">Search Courses</h2>
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="Search the course" 
              className="w-full md:w-1/2 px-2 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
            </div>     
      </section>
 

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-8 ">
        <h2 className="text-2xl font-bold text-center mb-4 text-white">
          Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800  rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
            >
              <Image
                src={service.image}
                alt={service.title}
                width={100}
                height={100}
                className="w-full h-80 object-cover"
              />
              <div className="p-4 bg-white text-black ">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-2 text-black">{service.description}</p>
                <button className="mt-4 px-10 py-2  border-gray text-purple-600 rounded-full hover:bg-purple-500  transition-transform hover:scale-110 hover:text-white">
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


