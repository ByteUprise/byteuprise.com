"use client";
import React, { useState } from "react";
import Button from "../Buttons/Button";
import Navbar1 from "./Navbar1";
import Navbar2 from "../../app/Services/Navbar2";
import Navbar3 from "./Navbar3";
import Navbar4 from "./Navbar4";
import Navbar5 from "./Navbar5";
import Link from 'next/link';
import { IoClose, IoMenu } from "react-icons/io5";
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
    <header className=" fixed flex flex-row-reverse md:flex-row bg-black items-center justify-between  px-4 sm:px-8 w-full z-20 border-b-[1px] pb-2 border-[#9161f1] py-2  md:py-0">
      <div>
        <Link href="/">
          <h2 className="relative  left-[-100px] md:left-0 text-[#9161f1] text-2xl sm:text-3xl font-bold cursor-pointer">
            ByteUprise
          </h2>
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
            <div className="flex flex-col md:flex-row space-x-4 md:pl-16">
              <Button />
              <Link href={'/SignIn'}>
              <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2">
                LogIn
              </button>
              </Link>
            </div>
          </li>
        </ul>
      </nav>

       {/* Mobile Menu Button */}
            <button className="sm:hidden text-[#8C52FF] text-3xl" onClick={toggleMenu}>
              {isMenuOpen ? <IoClose /> : <IoMenu />}
            </button>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4  text-3xl text-[#8C52FF]" onClick={toggleMenu}>
          <IoClose />
        </button>
        <nav className="flex flex-col space-y-4 mt-10 text-lg">
          <Link href=" " onClick={() => toggleItem1()} className="flex flex-row items-center justify-between text-xl">Programs We Offer <GoChevronRight/></Link>
          <Link href=" " onClick={() => toggleItem2()} className="flex flex-row items-center justify-between text-xl">Services<GoChevronRight/></Link>
          <Link href=" " onClick={() => toggleItem3()} className="flex flex-row items-center justify-between text-xl">Our Insights <GoChevronRight/></Link>
          <Link href=" " onClick={() => toggleItem4()} className="flex flex-row items-center justify-between text-xl">Who We Are <GoChevronRight/></Link>
          <Link href=" " onClick={() => toggleItem5()} className="flex flex-row items-center justify-between text-xl">Careers <GoChevronRight/></Link>
          
          <Button />
          <Link href={'/SignIn'}>
          <button className="w-full px-5 py-2 rounded-full bg-[#8C52FF] border border-[#8C52FF] text-white hover:bg-transparent hover:text-[#8C52FF] transition-all duration-300">
            LogIn
          </button>
          </Link>
        </nav>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isItem1Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem1}>
        <GoChevronLeft/> Back
        </button>
        <Navbar1Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isItem2Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center text-xl text-[#8C52FF]" onClick={toggleItem2}>
        <GoChevronLeft/> Back
        </button>
        <Navbar2Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isItem3Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center text-xl text-[#8C52FF]" onClick={toggleItem3}>
        <GoChevronLeft/> Back
        </button>
        <Navbar3Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isItem4Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem4}>
        <GoChevronLeft/> Back
        </button>
        <Navbar4Mobile/>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black shadow-lg transform ${isItem5Open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out sm:hidden z-50 p-5`}
      >
        <button className="absolute top-4 flex flex-row items-center  text-xl text-[#8C52FF]" onClick={toggleItem5}>
        <GoChevronLeft/> Back
        </button>
       <Navbar5Mobile/>
      </div>
    </header>
  );
};

export default Header;
