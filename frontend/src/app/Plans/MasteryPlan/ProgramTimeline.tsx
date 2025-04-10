import React from "react";
import Image from "next/image";

export default function ProgramTimeline() {
  return (
    <div className="bg-black text-white pb-[8rem] px-[20px] md:px-[105px]">
      <h1 className="text-center font-bold text-3xl">Program Timeline</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-[15px]  mt-[2.5rem] p-8 border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/resources.png"
              alt="resources-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">Month 1</p>
          <p className="text-center text-[16px] pt-3">
          Provisional & Training Period (30 Days): Task evaluation and foundational skill development.
          </p>
        </div>

        <div className="  rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/img-1.png"
              alt="coding-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">Month 2-3</p>
          <p className="text-center text-[16px] pt-3">
          Focused training, small tasks, and local project work enhance skills, apply knowledge, and foster teamwork.


          </p>
        </div>

        <div className="   rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10 ">
            <Image
              src="/images/img-2.png"
              alt="coding-icon-2"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">Month 4-6</p>
          <p className="text-center text-[16px] pt-3">
          Engage in live projects tackling real challenges, culminating in a capstone project showcasing skills.
          </p>
        </div>
      </div>
    </div>
  );
}
