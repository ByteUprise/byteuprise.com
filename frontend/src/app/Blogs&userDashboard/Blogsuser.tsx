"use client";


import { useState } from "react";
import { Button } from "@/components/ui/button";
import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";
const categories = [
  "All",
  "Career Advice",
  "Tech Updates",
  "Industry News",
  "Development Tips",
];

const articles = [
  {
    readTime: "5 min read",
    category: "Career Growth",
    title: "How to Land Your First Developer Job",
    description: "Essential tips and strategies for breaking into the tech industry as a developer...",
    author: "Sarah Johnson",
    authorImage: "/blog&user (6).jpg",
    date: "July 12, 2023",
    image: "/blogs&user (0) .jpg",
    badgeColor: "bg-red-600",
  },
  {
    category: "Interviews",
    readTime: "8 min read",
    title: "Mastering Technical Interviews",
    description: "A comprehensive guide to preparing for and excelling in technical interviews...",
    author: "Michael Chen",
    authorImage: "/blog&user (7).jpg",
    date: "July 10, 2023",
    image: "/blogs&user (1).jpg",
    badgeColor: "bg-green-600",
  },
  {
    category: "Resume Tips",
    readTime: "6 min read",
    title: "Crafting the Perfect Tech Resume",
    description: "Learn how to create a compelling resume that highlights your technical skills...",
    author: "Emily Rodriguez",
    authorImage: "/blog&user (8).jpg",
    date: "July 8, 2023",
    image: "/blogs&user (2).jpg",
    badgeColor: "bg-orange-600",
  },
  {
    readTime: "7 min read",
    category: "Data Science",
    title: "Breaking into Data Science",
    description: "Essential skills and pathways to start your career in data science...",
    author: "Alex Turner",
    authorImage: "/blog&user (9).jpg",
    date: "July 7, 2023",
    image: "/blog&user (3).jpg",
    badgeColor: "bg-pink-600",
  },
  {
    readTime: "4 min read",
    category: "UX Design",
    title: "UX Design Career Guide",
    description: "How to build a successful career in UX design from scratch...",
    author: "David Park",
    authorImage: "/blog&user (10).jpg",
    date: "July 5, 2023",
    image: "/blog&user (4).jpg",
    badgeColor: "bg-purple-600",
  },
  {
    readTime: "9 min read",
    category: "DevOps",
    title: "DevOps Career Path",
    description: "Complete guide to starting your career in DevOps engineering...",
    author: "Rachel Wong",
    authorImage: "/blog&user (11).jpg",
    date: "July 3, 2023",
    image: "/blog&use (5).jpg",
    badgeColor: "bg-pink-600",
  },
];

export default function ArticleCards() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="bg-black min-h-screen p-10 flex flex-col items-center gap-8">
      {/* Search and Filter Section */}
      <div className="bg-black p-4 w-full max-w-6xl flex flex-col gap-4">
        <div className="flex items-center gap-2 w-full bg-gray-900 text-white border border-gray-700 p-2 rounded-md">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search articles..."
            className="bg-transparent text-white focus:ring-0 focus:border-0 w-full outline-none"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm rounded-md transition-all ${
                selectedCategory === category
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category}
            </Button>
          ))}
          <Button className="px-4 py-2 text-sm bg-gray-800 text-gray-300 hover:bg-gray-700 ml-auto md:ml-[418px]">
            Most Recent
          </Button>
        </div>
      </div>

      {/* Article Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {articles.map((article, index) => (
          <div
            key={index}
            className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg"
          >
            <Image
              src={article.image}
              width={400}
              height={300}
              alt={article.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] w-full">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                <div className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${article.badgeColor}`}>
                  {article.category}
                </div>
                <p className="">{article.readTime}</p>
              </div>
              <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
              <p className="text-gray-400 text-sm mb-4 ">{article.description}</p>
              <div className="flex items-center mt-4 ">
                <Image src={article.authorImage} width={30} height={30} alt={article.author} className="rounded-full mr-2" />
                <div className="flex flex-col text-sm text-gray-300 mt-4">
                  <span className="font-medium">{article.author}</span>
                  <span className="text-xs">Posted on {article.date}</span>
                  <button className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] mx-2 my-2  rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white ml-[180px] -mt-[36px] w-[120px] h-[40px]">
                Read More →
              </button>
                </div>
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

