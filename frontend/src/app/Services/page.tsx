"use client";
import React from "react";
import { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
// import Header from "@/components/Header/Header";
import { Search, UserSearch } from "lucide-react";
import Morquee1 from "@/components/morquee1";
import { FaSearch } from "react-icons/fa";
import Header from "@/components/Header/Header";





 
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
      <Header />
     <section className="mt-8">
      <div className=" max-w-7xl h-[700px] mx-auto bg-[url('/images/image.png')] bg-cover bg-center ">
      <h1 className="text-white text-8xl font-bold pt-[60px] ml-[50px]">Services</h1>
      <p className="pt-8 inter-100  text-gray-300 ml-[50px]">Embark on a transformative journey with ByteUprise Dreams evolve into skills,<br></br>  aspirations flourish into expertise. Join us, where visionary paths converge into<br></br> paths converge into real-world mastery.</p>
      <br></br><br></br> <br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
      <Morquee1/>
      </div>
     
     </section>
     
     

      {/* Search Section */}
      <section className=" flex flex-col justify-center items-center mt-[100px] ">
  <h1 className="text-4xl font-bold text-center mb-12">Search Courses</h1>
  <div className="flex items-center bg-white shadow-md rounded-full px-4 py-2 w-full max-w-3xl">
      {/* Search Icon */}
      <FaSearch className="text-gray-500 mr-2" />
      
      {/* Input Field */}
      <input
        type="text"
        placeholder="Search the course"
        className="flex-grow outline-none text-gray-700 placeholder-gray-400"
      />

      {/* Search Button */}
      <button className="text-gray-700 px-8 py-2 ml-24 shadow-md hover:bg-[#8357DA] hover:text-white hover:px-12 ">
        Search
      </button>
    </div>
</section>

    
   {/* Services Grid */}
      <section className="container mx-auto px-4 py-8  mt-[100px] mb-[100px]">
        <h1 className="text-4xl font-bold text-center mb-4 text-white">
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
                <button
      className="relative border-[1.5px] border-t-[#8357DA] border-b-[#8357DA]  border-transparent rounded-3xl text-[#8357DA] text-2xs py-2 px-[80px] overflow-hidden group transition-all duration-300 mt-[20px]"
    >
      {/* Animated background */}
      <span
        className="absolute inset-0 bg-gradient-to-r from-[#8357DA] via-[#8357DA] to-[#8357DA] transparent transform scale-x-0 group-hover:animate-left-to-right group-hover:origin-left group-hover:scale-x-100 transition-transform duration-500"
      ></span>

      {/* Text */}
      <span className="relative z-10 text-[#8357DA] group-hover:text-white transition-colors duration-300">
        Explore Now
      </span>

      {/* Icon */}
      <i
        className="bi bi-arrow-right ml-1 transition-transform ease-in-out duration-300 transform group-hover:translate-x-0 group-hover:opacity-100 -translate-x-6 opacity-0"
      />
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


