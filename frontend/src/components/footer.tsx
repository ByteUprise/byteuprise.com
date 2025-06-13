
import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import Image from "next/image";

const QuickLinks = [
  { name: "Home", url: "/" },
  { name: "Internships", url: "#" },
  { name: "Training", url: "#" },
  { name: "Resources", url: "#" },
  { name: "Our Blog", url: "#" },
  { name: "Pricing", url: "#" },
];

const Services = [
  { name: "UI/UX Design", url: "#" },
  { name: "Web App Development", url: "#" },
  { name: "Mobile App Development", url: "#" },
  { name: "E-Commerce Solution", url: "#" },
  { name: "Custom Software Development", url: "#" },
  { name: "Digital Marketing and SEO", url: "#" },
  { name: "DevOps Services", url: "#" },
  { name: "Cloud Solution & Hosting", url: "#" },
  { name: "API Development & Integration", url: "#" },
  { name: "CyberSecurity", url: "#" },
  { name: "Data Analytics & Power Bi", url: "#" },
  { name: "Machine Learning & AI", url: "#" },
  { name: "Block Chain Development", url: "#" },
  { name: "IT Support & Maintenance", url: "#" },
  { name: "Consulting", url: "#" },
];

const Company = [
  { name: "About ByteUprise", url: "#" },
  { name: "Departments", url: "#" },
  { name: "Meet Our Team", url: "#" },
  { name: "Careers", url: "#" },
  { name: "FAQ's", url: "#" },
  { name: "Contact Us", url: "#" },
];

const Legal = [
  { name: "Privacy Policy", url: "#" },
  { name: "Terms & Condition", url: "#" },
  { name: "Refund", url: "#" },
  { name: "Cancellation Policy", url: "#" },
  { name: "Support", url: "#" },
];

const Contact = [
  {
    address: `Headquarter 1: Nagpur - Royal Gayatri Park, Madhav Nagri
Headquarter 2: Pune - 403, Malhar Heights, Gama Building, Shivnagar, Chirke Colony, Lohegaon`
  },
  { email: "byteuprise@gmail.com", contact: "7387943653, 7263020556" },
];
const SocialLinks = [
  { name: "Twitter", url: "https://twitter.com" },
  { name: "Facebook", url: "https://facebook.com" },
  { name: "Instagram", url: "https://instagram.com" },
  { name: "LinkedIn", url: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <div className="flex flex-wrap w-full lg:px-16 px-4 h-auto">
      {/* Quick Links */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4 h-[200px]">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">
          Quick Links
        </h4>
        <ul className="space-y-1">
          {QuickLinks.map((item, idx) => (
            <li
              key={idx}
              className="text-sm text-gray-500 cursor-pointer lg:text-[16px] md:text-[16px]"
            >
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
            <li
              key={idx}
              className="text-sm text-gray-500 cursor-pointer lg:text-[16px] md:text-[16px]"
            >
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
            <li
              key={idx}
              className="text-sm text-gray-500 cursor-pointer lg:text-[16px] md:text-[16px]"
            >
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
            <li
              key={idx}
              className="text-sm text-gray-500 cursor-pointer lg:text-[16px] md:text-[16px]"
            >
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      {/* Contact & Social */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Address</h4>
        <p className="text-sm text-white">{Contact[0].address}</p>

        <h4 className="font-semibold text-lg mt-4 mb-2 text-[#8B5CF6]">Contact Us</h4>
        <p className="text-sm text-white">{Contact[1].email}</p>
        <p className="text-sm text-white">{Contact[1].contact}</p>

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

        <div className="mt-4 space-y-0">
          {SocialLinks.map((link, idx) => (
            <Link key={idx} href={link.url} passHref>
              <div className="text-sm text-gray-500 flex items-center cursor-pointer">
                <span className="mr-1 text-[#8B5CF6] lg:text-[16px] md:text-[16px]">
                  {link.name}
                </span>
                <GoArrowUpRight className="text-[#8B5CF6]" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <section className="w-full mt-8">
        <div className="relative">
          <form>
            <h2 className="text-3xl font-bold pl-4 md:pl-8">
              ByteUprise Newsletter
            </h2>
            <div className="flex ml-10 mt-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full md:w-[400px] bg-transparent border-b border-purple-500 focus:outline-none focus:border-purple-300 pb-2"
              />
              <button type="submit" className="text-purple-500">
                →
              </button>
            </div>
          </form>
          <Image src="/images/BYTE-1.png" width={800} height={400} className="h-auto w-full mt-4"  alt="image"/>
        </div> 
      </section>

/* Footer bottom */}
      <div className="w-full text-center mt-8 pt-6 border-t border-gray-700 text-sm text-gray-400">
        © {new Date().getFullYear()} ByteUprise. All rights reserved. | Powered by{" "}
        <a href="https://gbjbuzz.com" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">
          gbjbuzz.com
        </a>
      </div>
      
    </div>
  );
} 
