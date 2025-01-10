import React from 'react';
import Button from "../Buttons/Button";
import Navbar1 from "./Navbar1";
import Navbar2 from "./Navbar2";
import Navbar3 from "./Navbar3";
import Navbar4 from "./Navbar4";
import Navbar5 from "./Navbar5";

const Header: React.FC = () => {
    return (
      <header className=" flex relative justify-around items-center w-[98.7vw] z-10">
        <div className=" content-center">
          <h2 className=" tracking-[-1.3px] text-[#9161f1] bricolage-grotesque text-3xl cursor-pointer">
            ByteUprise
          </h2>
        </div>
        <nav className=" content-center">
          <ul className="flex text-sm font-light items-center montserrat-400  ">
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
          </ul>
        </nav>
        <div className="flex justify-center items-center">
          <Button />
          {/* <button className="dm-sans px-5 py-2 me-3 rounded-s-full rounded-e-full text-[#8C52FF] border-[1px] border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] transition-all duration-300 transform ">Lets Connect</button> */}
          <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2">
            LogIn
          </button>
        </div>
      </header>
  );
};

export default Header;