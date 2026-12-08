"use client";
import React, { useEffect, useState } from "react";
import Button from "../Buttons/Button";
import Navbar1 from "./Navbar1";
import Navbar2 from "../../app/Services/Navbar2";
import Navbar3 from "./Navbar3";
import Navbar4 from "./Navbar4";
import Navbar5 from "./Navbar5";
import Link from 'next/link';
import { IoClose, IoMenu, IoMoon, IoSunny } from "react-icons/io5";
import { GoChevronLeft,GoChevronRight } from "react-icons/go";
import Navbar1Mobile from "./Navbar1Mobile";
import Navbar2Mobile from "./Navbar2Mobile";
import Navbar5Mobile from "./Navbar5Mobile";
import Navbar4Mobile from "./Navbar4Mobile";
import Navbar3Mobile from "./Navbar3Mobile";
 

const Header: React.FC = () => {
   const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
   const [isItem1Open, setIsItem1Open] = useState<boolean>(false);
   const [isItem2Open, setIsItem2Open] = useState<boolean>(false);
   const [isItem3Open, setIsItem3Open] = useState<boolean>(false);
   const [isItem4Open, setIsItem4Open] = useState<boolean>(false);
   const [isItem5Open, setIsItem5Open] = useState<boolean>(false);
   const [isDark, setIsDark] = useState<boolean>(false);
   useEffect(() => { setIsDark(document.documentElement.classList.contains("dark")); }, []);
   const toggleTheme = () => {
     const next = !document.documentElement.classList.contains("dark");
     document.documentElement.classList.toggle("dark", next);
     try { localStorage.setItem("byteuprise-theme", next ? "dark" : "light"); } catch {}
     setIsDark(next);
   };
  
    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
    };
    const toggleItem1 = () => {
      setIsItem1Open(!isItem1Open);
    };
    const toggleItem2 = () => {
      setIsItem2Open(!isItem2Open);
    };
    const toggleItem3 = () => {
      setIsItem3Open(!isItem3Open);
    };
    const toggleItem4 = () => {
      setIsItem4Open(!isItem4Open);
    };
    const toggleItem5 = () => {
      setIsItem5Open(!isItem5Open);
    };
    
  return (
    <header className="fixed inset-x-0 top-0 z-20 w-full border-b border-gray-200 bg-white/95 text-gray-900 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-[88px] sm:h-[96px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <div>
        <Link href="/" aria-label="ByteUprise home" className="inline-flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/byteuprise-logo.svg" alt="ByteUprise" className="bu-logo-light h-16 w-auto object-contain sm:h-[76px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/byteuprise-logo-reversed.svg" alt="" aria-hidden="true" className="bu-logo-dark h-16 w-auto object-contain sm:h-[76px]" />
        </Link>
      </div>
      <nav className="w-full sm:w-auto flex justify-center ">
        <ul
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } sm:flex flex-col sm:flex-row text-m font-light items-center montserrat-400 space-y-2 sm:space-y-0`}
        >
          <li className="px-2">
            <Navbar1 />
          </li>
          <li className="px-2">
            <Navbar2 />
          </li>
          <li className="px-2">
            <Navbar3 />
          </li>
          <li className="px-2">
            <Navbar4 />
          </li>
          <li className="px-2">
            <Navbar5 />
          </li>
          <li className="px-2">
            <Link href="https://learn.byteuprise.org" className="font-medium text-gray-900 hover:text-[#6D28D9]">Courses</Link>
          </li>
          <li className="px-2">
            <div className="flex flex-col md:flex-row space-x-4 md:pl-8">
              <Button />
              <Link href={'/SignIn'}>
              <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:text-[#8C52FF] transition-all duration-300 m-2">
                LogIn
              </button>
              </Link>
            </div>
          </li>
        </ul>
      </nav>

       <button type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} title={isDark ? "Light theme" : "Dark theme"} className="ml-2 shrink-0 rounded-full border border-gray-300 p-2 text-xl text-[#8C52FF]">
              {isDark ? <IoSunny /> : <IoMoon />}
            </button>
       {/* Mobile Menu Button */}
            <button className="sm:hidden text-[#8C52FF] text-3xl" onClick={toggleMenu}>
              {isMenuOpen ? <IoClose /> : <IoMenu />}
            </button>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4  text-3xl text-[#8C52FF]" onClick={toggleMenu}>
          <IoClose />
        </button>
        <nav className="flex flex-col space-y-4 mt-10 text-lg">
          <button type="button" onClick={() => toggleItem1()} className="flex w-full flex-row items-center justify-between text-left text-xl">Programs We Offer <GoChevronRight/></button>
          <button type="button" onClick={() => toggleItem2()} className="flex w-full flex-row items-center justify-between text-left text-xl">Services<GoChevronRight/></button>
          <button type="button" onClick={() => toggleItem3()} className="flex w-full flex-row items-center justify-between text-left text-xl">Our Insights <GoChevronRight/></button>
          <button type="button" onClick={() => toggleItem4()} className="flex w-full flex-row items-center justify-between text-left text-xl">Who We Are <GoChevronRight/></button>
          <button type="button" onClick={() => toggleItem5()} className="flex w-full flex-row items-center justify-between text-left text-xl">Careers <GoChevronRight/></button>
          <Link href="https://learn.byteuprise.org" className="flex flex-row items-center justify-between text-xl">Courses <GoChevronRight/></Link>
          
          <Button />
          <Link href={'/SignIn'}>
          <button className="w-full px-5 py-2 rounded-full bg-[#8C52FF] border border-[#8C52FF] text-white hover:bg-transparent hover:text-[#8C52FF] transition-all duration-300">
            LogIn
          </button>
          </Link>
        </nav>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isItem1Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem1}>
        <GoChevronLeft/> Back
        </button>
        <Navbar1Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isItem2Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center text-xl text-[#8C52FF]" onClick={toggleItem2}>
        <GoChevronLeft/> Back
        </button>
        <Navbar2Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isItem3Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center text-xl text-[#8C52FF]" onClick={toggleItem3}>
        <GoChevronLeft/> Back
        </button>
        <Navbar3Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isItem4Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem4}>
        <GoChevronLeft/> Back
        </button>
        <Navbar4Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white text-gray-900 shadow-lg transform ${isItem5Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem5}>
        <GoChevronLeft/> Back
        </button>
       <Navbar5Mobile/>
      </div>
      </div>
    </header>
  );
};

export default Header;
