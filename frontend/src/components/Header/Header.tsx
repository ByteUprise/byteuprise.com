"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoClose, IoMenu } from "react-icons/io5";
import { NAV_LINKS } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): simple navigation for the two journeys —
// students (Internships) and businesses (AI Solutions / Development / Services).
// The old multi-level dropdown nav (Navbar1–5) is no longer used by this header.
// No LogIn button: no verified live portal exists yet (see DEV-REPORT).
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 z-20 w-full border-b border-[#9161f1] bg-black">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-8">
        <Link href="/">
          <span className="cursor-pointer font-display text-2xl font-bold text-[#9161f1] sm:text-3xl">
            ByteUprise
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                pathname === link.url
                  ? "bg-[#8C52FF] text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-3 rounded-full border border-[#8C52FF] bg-[#8C52FF] px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-transparent"
          >
            Discuss Your Project
          </Link>
        </nav>

        <button
          className="text-3xl text-[#8C52FF] lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          className="flex flex-col gap-1 border-t border-gray-800 bg-black px-4 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              onClick={() => setIsMenuOpen(false)}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                pathname === link.url
                  ? "bg-[#8C52FF] text-white"
                  : "text-gray-200 hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 rounded-full bg-[#8C52FF] px-5 py-3 text-center text-base font-semibold text-white"
          >
            Discuss Your Project
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
