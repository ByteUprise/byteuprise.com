import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";

// Data Arrays
const QuickLinks = [
  { name: "Home", url: "/" },
  { name: "Internships", url: "/internshipplans" },
  { name: "Training", url: "/TrainingPrograms" },
  { name: "Courses", url: "https://learn.byteuprise.org" },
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
  { name: "Cyber Security", url: "/Services" },
  { name: "Data Analytics & Power BI", url: "/Services" },
  { name: "Machine Learning & AI", url: "/Services" },
  { name: "Blockchain Development", url: "/Services" },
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
  { name: "Terms & Conditions", url: "/TermsCondition" },
  { name: "Refund", url: "/Refund" },
  { name: "Support", url: "/letsConnect" },
];

const Contact = [
  {
    address: `Nagpur, Maharashtra`,
  },
  { email: "contact@byteuprise.org", hrEmail: "hr@byteuprise.org", contact: "7387943653, 7263020556" },
];

const SocialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/byteuprise" },
];

export default function Footer() {
  return (
    <footer className="w-full overflow-x-hidden border-t border-gray-200 bg-white text-gray-900">
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap px-4 pt-12 sm:px-6 lg:px-8">
      {/* Quick Links */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-full min-[420px]:w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Quick Links</h4>
        <ul className="space-y-1">
          {QuickLinks.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-600 hover:text-[#6D28D9]">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-full min-[420px]:w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Services</h4>
        <ul className="space-y-1">
          {Services.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-600 hover:text-[#6D28D9]">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Company */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-full min-[420px]:w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Company</h4>
        <ul className="space-y-1">
          {Company.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-600 hover:text-[#6D28D9]">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Legal */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-full min-[420px]:w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Legal</h4>
        <ul className="space-y-1">
          {Legal.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-600 hover:text-[#6D28D9]">
              <Link href={item.url}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact & Social */}
      <div className="lg:w-1/5 md:w-1/4 sm:w-1/3 w-full min-[420px]:w-1/2 p-4">
        <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Address</h4>
        <p className="text-sm text-gray-700 whitespace-pre-line">{Contact[0].address}</p>

        <h4 className="font-semibold text-lg mt-4 mb-2 text-[#8B5CF6]">Contact Us</h4>
        <p className="text-sm text-gray-700">{Contact[1].email}</p>
        <p className="text-sm text-gray-700">{Contact[1].hrEmail}</p>
        <p className="text-sm text-gray-700">{Contact[1].contact}</p>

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
          <form className="px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">ByteUprise Newsletter</h2>
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full min-w-0 md:w-[400px] bg-transparent border-b border-purple-500 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:border-purple-700 pb-2 mr-4"
              />
              <button type="submit" className="text-purple-500 text-2xl">→</button>
            </div>
          </form>
          <div className="mt-8 px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/byteuprise-logo.svg" alt="ByteUprise" className="bu-logo-light h-16 w-auto object-contain" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/byteuprise-logo-reversed.svg" alt="" aria-hidden="true" className="bu-logo-dark h-16 w-auto object-contain" />
          </div>
        </div>
      </section>

      {/* Footer bottom */}
      <div className="w-full text-center mt-8 py-6 border-t border-gray-200 text-sm text-gray-600">
        © {new Date().getFullYear()} ByteUprise. All rights reserved.
      </div>
      </div>
    </footer>
  );
}
