import React from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";

// Navigation links
const Navigation = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about" },
  { name: "Services", url: "/services" },
  { name: "Careers", url: "/careers" },
  { name: "Contact", url: "/contact" },
];

// Social media links
const SocialLinks = [
  { name: "Instagram", url: "https://instagram.com/byteuprise" },
  { name: "LinkedIn", url: "https://linkedin.com/company/byteuprise" },
  { name: "Twitter", url: "https://twitter.com/byteuprise" },
  { name: "Facebook", url: "https://facebook.com/byteuprise" },
];

// Contact info
const Contact = [
  {
    address: `Headquarter 1: GBJBuzz Private Limited, Royal Gayatri Park, Madhav Nagri, Nagpur, Maharashtra, India - 440027
Headquarter 2: Pune - 403, Malhar Heights, Gama Building, Shivnagar, Chirke Colony, Lohegaon`,
  },
  {
    email: "byteuprise@gmail.com",
    contact: "7387943653, 7263020556",
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        
        {/* Logo & Tagline */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#8B5CF6]">ByteUprise</h2>
          <p className="text-sm text-gray-300">
            Empowering youth and businesses with next-gen digital solutions.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Navigation</h4>
          <ul className="space-y-1">
            {Navigation.map((item, idx) => (
              <li key={idx}>
                <Link href={item.url}>
                  <span className="text-sm text-gray-300 hover:text-white transition cursor-pointer">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Address</h4>
          <p className="text-sm text-gray-300 whitespace-pre-line">
            {Contact[0].address}
          </p>

          <h4 className="font-semibold text-lg mt-4 mb-2 text-[#8B5CF6]">Contact Us</h4>
          <p className="text-sm text-gray-300">{Contact[1].email}</p>
          <p className="text-sm text-gray-300">{Contact[1].contact}</p>
        </div>

        {/* Social Links */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg mb-2 text-[#8B5CF6]">Follow Us</h4>
          <div className="space-y-1">
            {SocialLinks.map((link, idx) => (
              <Link key={idx} href={link.url} passHref>
                <div className="text-sm text-gray-400 flex items-center hover:text-white transition cursor-pointer">
                  <span className="mr-1 text-[#8B5CF6]">{link.name}</span>
                  <GoArrowUpRight className="text-[#8B5CF6]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} ByteUprise. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
