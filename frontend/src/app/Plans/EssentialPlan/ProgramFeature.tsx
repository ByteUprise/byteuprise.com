import React from "react";
import Image from "next/image";
export default function ProgramFeature() {
  return (
    <div className=" text-white bg-black pb-[8rem] mt-5">
      <h1 className="text-center font-bold text-3xl">Program Features</h1>
      <p className="text-center  text-lg pt-5">
        Discover the comprehensive aand opportunities that our internship
        program offers to
        <br /> enhance your professional journey
      </p>

      <div className="flex flex-wrap justify-between gap-4 pl-[1.5rem]  md:pl-[5rem] md:pr-[5rem] pt-[2rem]">
        <div className="w-[325px] md:h-[210px]    rounded-[15px] mt-[2.5rem] border bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/letter.png"
              alt="letter-icon"
              // className="h-[50px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Exclusive Offer Letter
          </p>
          <p className="text-center text-[15px] pt-3">
            Receive an offical offer letter recognizing your <br />
            participation and achievements in the program
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/certificate.png"
              alt="certificate-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Internship Certificate
          </p>
          <p className="text-center text-[15px] pt-3">
            Earn a verified certificate upon sucessfull <br />
            completion of the internship program.
          </p>
        </div>

        <div className="w-[325px] md:-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient  border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/badge.png"
              alt="badge-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Digital Badge
          </p>
          <p className="text-center text-[15px] pt-3">
            Showcase your achievement with a verified digital
            <br /> badge for your online portfolio
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient  border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/linkedin.png"
              alt="linkedIn-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            LinkedIn Profile Badge
          </p>
          <p className="text-center text-[15px] pt-3">
            Add a professional badge to your Linkedin profile to
            <br /> highlight your internship experience
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/weeklySession.png"
              alt="calender-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Weekly Session
          </p>
          <p className="text-center text-[15px] pt-3">
            Participate in regular interactive sessions with
            <br /> industry expert and mentors
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/finalProject.png"
              alt="project-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Final Project
          </p>
          <p className="text-center text-[15px] pt-3">
            Work on real-world projects to build your portfolio
            <br /> and gain practical experience
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/task.png"
              alt="task-list-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Task Evaluation
          </p>
          <p className="text-center text-[15px] pt-3">
            Receive regular feedback and evaluation on your <br />
            performance and progress
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/resources.png"
              alt="resources-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Learning Resources
          </p>
          <p className="text-center text-[15px] pt-3">
            Access comprehensive learning materials and
            <br /> resources to support your growth
          </p>
        </div>

        <div className="w-[325px] md:h-[210px]    rounded-[15px]  mt-[2.5rem] border  bg-custom-gradient-2 hover:bg-custom-gradient border-[#8C52FF80]">
          <div className="flex justify-center pt-10">
            <Image
              src="/images/techTraining.png"
              alt="setting-icon"
              className="h-[60px] w-[60px]"
              height={60}
              width={60}
            />
          </div>
          <p className="text-center pt-2 text-[20px] font-medium">
            Technical Training
          </p>
          <p className="text-center text-[15px] pt-3">
            Get hands on technical training in your field of <br />
            interest with expert guidance
          </p>
        </div>
      </div>
    </div>
  );
}
