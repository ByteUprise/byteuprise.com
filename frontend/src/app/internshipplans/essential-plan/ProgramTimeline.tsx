import React from "react";
import Image from "next/image";

export default function ProgramTimeline() {
  return (
    <div className="bg-black text-white pb-[8rem] px-[20px] md:px-[105px]">
      <h1 className="text-center font-bold  lg:text-[60px] md:text-[50px] text-[32px]
">Program Timeline</h1>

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
          <p className="text-center pt-2 text-[20px] font-medium">Week 1</p>
          <p className="text-center text-[16px] pt-3">
          Focus on core concepts through learning materials and classes.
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
          <p className="text-center pt-2 text-[20px] font-medium">Week 2</p>
          <p className="text-center text-[16px] pt-3">
           Engage in small tasks designed to apply learned<br/> concepts.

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
          <p className="text-center pt-2 text-[20px] font-medium">week 3-4</p>
          <p className="text-center text-[16px] pt-3">
          Work on the final project, applying skills to complete<br/> a real-world task.
          </p>
        </div>
      </div>
    </div>
  );
}
