"use client";
import React from "react";
import Image from "next/image";
import Footer from "@/components/footer";
// import Header from "@/components/Header/Header";
import Morquee1 from "@/components/morquee1";
import { FaSearch } from "react-icons/fa";
import Header from "@/components/Header/Header";
import ExploreNow from "@/components/Buttons/ExploreNow";

export default function Services() {
  const cards = [
    {
      title: "UI/UX Design",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Web Application Development",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Mobile Application Development",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "E-Commerce Solution",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Custom Software Development",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Digital Marketing & SEO",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "DevOps Services",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Cloud Solutions & Hosting",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "API Development & Integration",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Cybersecurity Services",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Data Analytics & Power BI",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Machine Learning & AI Solutions",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Blockchain Development",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "IT support & Maintenance",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
    {
      title: "Consulting Services",
      description:
        "Embark on a transformative journey with ByteUprise Dreams evolve into skills,aspiration flourish into expertise.",
      image: "/images/service.png",
    },
  ];

  return (
    <div className="bg-black text-white mi-h-screen">
      {/* Hero Section */}
      <Header />
      <section className=" relative px-[20px] md:px-[105px]">
        <div className="relative  max-w-7xl md:h-[700px] mx-auto bg-[url('/laptops.gif')] bg-cover bg-center py-20">
          <h1 className=" text-white text-[40px] md:text-6xl font-bold md:pt-[60px] text-center md:text-left">Services</h1>
          <p className=" pt-8 inter-100 text-center md:text-left text-[20px] text-xl text-gray-300 mb-80">
            Embark on a transformative journey with ByteUprise Dreams evolve
            into skills,<br></br> aspirations flourish into expertise. Join us,
            where visionary paths converge into<br></br> paths converge into
            real-world mastery.
          </p>
          <Morquee1 />
        </div>
      </section>

      {/* Search Section */}
      <section className=" flex flex-col justify-center items-center mt-[200px] px-[20px] md:px-[105px] ">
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
          <button className="text-gray-700 md:px-8 py-2 md:ml-24 shadow-md hover:bg-[#8357DA] hover:text-white hover:px-12 ">
            Search
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto  py-8 px-[20px] md:px-[90px]  mt-[100px] mb-[100px]">
        <h1 className="text-4xl font-bold text-center mb-4 text-white">
          Our Popular Courses
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {cards.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800  rounded-2xl overflow-hidden shadow-lg  transition-transform mt-[60px]  md:h-[460px] md:w-[350px]"
            >
              <Image
                src={service.image}
                alt={service.title}
                width={500}
                height={80}
                className="w-full h-[250px] object-cover"
              />
              <div className="p-4 bg-white text-black h-[210px]">
                <h2 className="text-xl font-bold">{service.title}</h2>
                <p className="mt-2 text-black">{service.description}</p>
                <ExploreNow />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
