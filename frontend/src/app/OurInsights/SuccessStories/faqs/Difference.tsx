import React from "react";
import Image from "next/image";

export default function Difference() {
  return (
    <div className="pb-20">
      <h1 className="text-center mt-[8rem] font-bold lg:text-[60px] md:text-[50px] text-[32px]">
        Why ByteUprise is Different
      </h1>

      <div className="flex flex-wrap gap-10 justify-center sm:pl-18 sm:pr-18 sm:pt-20 sm:pb-8 pl-8 pr-8 pt-20">
        <div className="hover:bg-c<imgustom-gradient bg-custom-gradient-2 h-[135px] w-screen sm:w-[45%] md:w-[45%] lg:w-[45%] border  shadow-[3px_3px_0_0_white]">
          <div className="pl-4 pt-4">
            <Image
              src="/images/img_1.png"
              height={30}
              width={30}
              alt="closedIcon"
            />
          </div>
          <p className="pl-4 pt-3 font-bold">Custom AI-Driven Solution</p>
          <p className="pl-4 pt-3 text-[12px]">
            Tailored processing solution to address your unique challenges
          </p>
        </div>

        <div className=" hover:bg-custom-gradient bg-custom-gradient-2 h-[135px] w-screen sm:w-[45%] md:w-[45%] lg:w-[45%] border shadow-[3px_3px_0_0_white]">
          <div className="pl-4 pt-4">
            <Image
              src="/images/img_2.png"
              height={30}
              width={30}
              alt="closedIcon"
            />
          </div>
          <p className="pl-4 pt-3 font-bold">Onshore + Offshore Efficiency</p>
          <p className="pl-4 pt-3 text-[12px]">
            Local project management combined with coat effective global
            production
          </p>
        </div>

        <div className=" hover:bg-custom-gradient bg-custom-gradient-2 h-[135px] w-screen sm:w-[45%] md:w-[45%] lg:w-[45%] border shadow-[3px_3px_0_0_white]">
          <div className="pl-4 pt-4">
            <Image
              src="/images/img_3.png"
              height={30}
              width={30}
              alt="closedIcon"
            />
          </div>
          <p className="pl-4 pt-3 font-bold">US-based support</p>
          <p className="pl-4 pt-3 text-[12px]">
            Dedicate local support for seamless communication
          </p>
        </div>

        <div className=" hover:bg-custom-gradient bg-custom-gradient-2 h-[135px] w-screen sm:w-[45%] md:w-[45%] lg:w-[45%] border shadow-[3px_3px_0_0_white]">
          <div className="pl-4 pt-4">
            <Image
              src="/images/img_4.png"
              height={30}
              width={30}
              alt="closedIcon"
            />
          </div>
          <p className="pl-4 pt-3 font-bold">High-Quality work</p>
          <p className="pl-4 pt-3 text-[12px]">
            Consitently, delivering excellence in every project
          </p>
        </div>
      </div>
    </div>
  );
}
