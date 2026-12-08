import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import Image from "next/image";

// Data Arrays
const QuickLinks = [
  { name: "Home", url: "/" },
  { name: "Internships", url: "/internshipplans" },
  { name: "Training", url: "/TrainingPrograms" },
];

const Services = [
  { name: "UI/UX Design", url: "/Services" },
  { name: "Web App Development", url: "/Services" },
  { name: "Mobile App Development", url: "/Services" },
  { name: "E-Commerce Solution", url: "/Services" },
  { name: "Custom Software Development", url: "/Services" },
  { name: "Digital Marketing and SEO", url: "/Services" },
  { name: "DevOps Services", url: "/Services" },
  { name: "Cloud Solution & Hosting", url: "/Services" },
  { name: "API Development & Integration", url: "/Services" },
  { name: "CyberSecurity", url: "/Services" },
  { name: "Data Analytics & Power Bi", url: "/Services" },
  { name: "Machine Learning & AI", url: "/Services" },
  { name: "Block Chain Development", url: "/Services" },
  { name: "IT Support & Maintenance", url: "/Services" },
  { name: "Consulting", url: "/Services" },
];

const Company = [
  { name: "About ByteUprise", url: "/WhoWeAre" },
  { name: "Meet Our Team", url: "/WhoWeAre/OurTeam" },
  { name: "Careers", url: "/Careers" },
  { name: "Contact Us", url: "/letsConnect" },
];

const Legal = [
  { name: "Terms & Condition", url: "/TermsCondition" },
  { name: "Refund", url: "/Refund" },
  { name: "Support", url: "/letsConnect" },
];

const Contact = [
  {
    address: `403, Malhar Heights, Gama Building, Shivnagar, Chirke Colony, Lohegaon, Pune, Maharashtra`,
  },
  { email: "contact@byteuprise.org", contact: "7387943653, 7263020556" },
];

const SocialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/byteuprise" },
];

export default function Footer() {
  return (
    <div className="flex flex-wrap w-full lg:px-16 px-4 h-auto bg-black text-white pt-10">
      {/* Quick Links */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Quick Links</h4>
        <ul className="space-y-1">
          {QuickLinks.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-400 hover:text-white">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Services</h4>
        <ul className="space-y-1">
          {Services.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-400 hover:text-white">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Company */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Company</h4>
        <ul className="space-y-1">
          {Company.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-400 hover:text-white">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Legal */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Legal</h4>
        <ul className="space-y-1">
          {Legal.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-400 hover:text-white">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact & Social */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Address</h4>
        <p className="text-sm text-gray-300 whitespace-pre-line">{Contact[0].address}</p>

        <h4 className="font-semibold text-lg mt-4 mb-2 text-[#8B5CF6]">Contact Us</h4>
        <p className="text-sm text-gray-300">{Contact[1].email}</p>
        <p className="text-sm text-gray-300">{Contact[1].contact}</p>

        <div className="mt-4 space-y-1">
          {SocialLinks.map((link, idx) => (
            <Link key={idx} href={link.url} passHref>
              <div className="text-sm text-gray-400 flex items-center hover:text-[#8B5CF6]">
                <span className="mr-1">{link.name}</span>
                <GoArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <section className="w-full mt-8">
        <div className="relative">
          <form className="px-4 md:px-8">
            <h2 className="text-3xl font-bold text-white">ByteUprise Newsletter</h2>
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full md:w-[400px] bg-transparent border-b border-purple-500 text-white focus:outline-none focus:border-purple-300 pb-2 mr-4"
              />
              <button type="submit" className="text-purple-500 text-2xl">→</button>
            </div>
          </form>
          <div className="mt-6">
            <Image
              src="/images/BYTE-1.png"
              width={800}
              height={400}
              alt="ByteUprise Logo"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Footer bottom */}
      <div className="w-full text-center mt-8 pt-6 border-t border-gray-700 text-sm text-gray-400">
        © {new Date().getFullYear()} ByteUprise. All rights reserved.
      </div>
    </div>
  );
}

