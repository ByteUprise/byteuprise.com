import React from "react";
import Image from "next/image";

export default function ProgramTimeline() {
  return (
    <div className="bg-black text-white pb-[8rem]">
      <h1 className="text-center font-bold text-3xl">Program Timeline</h1>

      <div className="flex flex-wrap justify-between gap-4 pl-[5rem] pr-[5rem] pb-[5rem] pt-[4rem]">
        <div className="w-[325px] h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/resources.png"
              alt="resources-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[15px] font-medium">Week 1</p>
          <p className="text-center text-[11px] pt-3">
            foundation learning with comprehensive study <br /> material and
            interactive lesson
          </p>
        </div>

        <div className="w-[325px] h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/img-1.png"
              alt="coding-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[15px] font-medium">Week 2</p>
          <p className="text-center text-[11px] pt-3">
            Hand on practice with coding expercise and real-
            <br /> world example
          </p>
        </div>

        <div className="w-[325px] h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10 ">
            <Image
              src="/images/img-2.png"
              alt="coding-icon-2"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[15px] font-medium">week 3-4</p>
          <p className="text-center text-[11px] pt-3">
            Project development phase with mentorship and <br /> portfolio
            building
          </p>
        </div>
      </div>
    </div>
  );
}
