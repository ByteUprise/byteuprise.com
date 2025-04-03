"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Bell, Settings } from "lucide-react";
import TalentCard from "./TalentCard"; // Import TalentCard Component
import { teamMembers } from "./data"; // Import team data

export default function Navbar() {
  const [search, setSearch] = useState("");

  const filteredTalents = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Navigation Bar */}
      <nav className="bg-[#292727] px-6 py-4 flex items-center justify-between">
        <Image src="/logo.png" alt="Logo" width={95} height={60} />
        <div className="relative flex-1 max-w-lg hidden md:block">
          <input
            type="text"
            placeholder="Search talents..."
            className="w-full px-4 py-2 pr-10 rounded-full bg-white text-gray-900"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute right-3 top-2.5 text-gray-500" size={20} />
        </div>
        <div className="flex space-x-4">
          <Bell className="text-purple-400 cursor-pointer" size={24} />
          <Settings className="text-purple-400 cursor-pointer" size={24} />
        </div>
      </nav>

      {/* Talent Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 mt-6">
        {filteredTalents.map((talent, index) => (
          <TalentCard key={index} talent={talent} />
        ))}
      </div>
    </div>
  );
}
