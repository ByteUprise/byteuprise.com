"use client"
import React, { useState } from 'react';
import Button from "../Buttons/Button";
import Navbar1 from "./Navbar1";
import Navbar2 from "../../app/Services/Navbar2";
import Navbar3 from "./Navbar3";
import Navbar4 from "./Navbar4";
import Navbar5 from "./Navbar5";

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="flex flex-row relative justify-between md:items-center px-4 sm:px-8 w-full z-20 border-b-[1px] pb-2 border-[#9161f1] ">
                        <div className="mb-2 sm:mb-0">
              <a href="/">
                <h2 className="tracking-[-1.3px] text-[#9161f1] bricolage-grotesque text-2xl sm:text-3xl cursor-pointer font-bold">
                  ByteUprise
                </h2>
              </a>
            </div>
            <nav className="w-full sm:w-auto  flex justify-center relative sm:static left-[100px]">
                {/* Hamburger Icon */}
                <button
                    className="sm:hidden flex flex-col justify-center items-center space-y-2"
                    onClick={toggleMenu}
                >
                    <div
                        className={`w-6 h-0.5 bg-[#8C52FF] transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''
                            }`}
                    ></div>
                    <div
                        className={`w-6 h-0.5 bg-[#8C52FF] transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                            }`}
                    ></div>
                    <div
                        className={`w-6 h-0.5 bg-[#8C52FF] transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                            }`}
                    ></div>
                </button>
                <ul className={`
                    ${isMenuOpen ? 'flex' : 'hidden'} 
                    sm:flex flex-col sm:flex-row text-m font-light items-center montserrat-400 space-y-2 sm:space-y-0
                `}>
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
                    <li className='px-2'>
                        <div className="flex flex-col md:flex-row space-x-4 md:pl-16">

                            <Button />

                            <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2">
                                LogIn
                            </button>

                        </div>
                    </li>

                </ul>
            </nav>




        </header>
    );
};

export default Header;
