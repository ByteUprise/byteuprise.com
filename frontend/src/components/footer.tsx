import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import Image from "next/image";
import { ALL_SERVICES, CONTACT, NAV_LINKS } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): no GBJBuzz anywhere (the old HQ1 address line
// is gone), no prices, verified contacts only. Social links only where the
// account is verified (Instagram @byteuprise); Twitter/LinkedIn are not
// linked until the handles are verified (see DEV-REPORT).
const SERVICE_LINKS = ALL_SERVICES.map((s) => ({ name: s.name, url: s.url }));

const LEGAL_LINKS = [
  { name: "Privacy Policy", url: "/privacy-policy" },
  { name: "Terms of Service", url: "/terms-of-service" },
  { name: "Refund Policy", url: "/terms-of-service" },
  { name: "Contact Us", url: "/contact" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", url: CONTACT.instagram },
];

export default function Footer() {
  return (
    <footer className="w-full bg-black px-4 pt-10 text-white lg:px-16">
      <div className="flex flex-wrap">
        <div className="w-1/2 p-4 sm:w-1/3 lg:w-1/5">
          <h4 className="mb-2 text-lg font-semibold text-[#8B5CF6]">Quick Links</h4>
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.url} className="text-sm text-gray-400 hover:text-white">
                <Link href={item.url}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-1/2 p-4 sm:w-1/3 lg:w-1/5">
          <h4 className="mb-2 text-lg font-semibold text-[#8B5CF6]">Services</h4>
          <ul className="space-y-1">
            {SERVICE_LINKS.map((item) => (
              <li key={item.name} className="text-sm text-gray-400 hover:text-white">
                <Link href={item.url}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-1/2 p-4 sm:w-1/3 lg:w-1/5">
          <h4 className="mb-2 text-lg font-semibold text-[#8B5CF6]">Internships</h4>
          <ul className="space-y-1">
            <li className="text-sm text-gray-400 hover:text-white">
              <Link href="/internships">Free AI Full Stack Internship</Link>
            </li>
            <li className="text-sm text-gray-400 hover:text-white">
              <Link href="/internships/ai-full-stack">Programme Details</Link>
            </li>
            <li className="text-sm text-gray-400 hover:text-white">
              <Link href="/internships/ai-full-stack#apply">Apply Now</Link>
            </li>
          </ul>
          <h4 className="mb-2 mt-6 text-lg font-semibold text-[#8B5CF6]">Legal</h4>
          <ul className="space-y-1">
            {LEGAL_LINKS.map((item) => (
              <li key={item.name} className="text-sm text-gray-400 hover:text-white">
                <Link href={item.url}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full p-4 sm:w-2/3 lg:w-2/5">
          <h4 className="mb-2 text-lg font-semibold text-[#8B5CF6]">Address</h4>
          <p className="whitespace-pre-line text-sm text-gray-300">
            {CONTACT.addressPune}
            {"\n"}
            {CONTACT.city}
          </p>

          <h4 className="mb-2 mt-4 text-lg font-semibold text-[#8B5CF6]">Contact Us</h4>
          <p className="text-sm text-gray-300">
            <a href={`mailto:${CONTACT.emailGeneral}`} className="hover:text-white">
              {CONTACT.emailGeneral}
            </a>
          </p>
          <p className="text-sm text-gray-300">
            <a href={`mailto:${CONTACT.emailHr}`} className="hover:text-white">
              {CONTACT.emailHr}
            </a>
          </p>
          <p className="text-sm text-gray-300">
            {CONTACT.phones.map((phone) => (
              <a key={phone} href={`tel:${phone}`} className="mr-3 hover:text-white">
                {phone}
              </a>
            ))}
          </p>

          <div className="mt-4 space-y-1">
            {SOCIAL_LINKS.map((link) => (
              <Link key={link.name} href={link.url} passHref>
                <span className="flex items-center text-sm text-gray-400 hover:text-[#8B5CF6]">
                  <span className="mr-1">{link.name}</span>
                  <GoArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Image
          src="/images/BYTE-1.png"
          width={800}
          height={400}
          alt="ByteUprise Logo"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="mt-8 w-full border-t border-gray-700 pb-6 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} ByteUprise. All rights reserved.
      </div>
    </footer>
  );
}
