import React from "react";
import Image from "next/image";

const features = [
  {
    name: "Exclusive Offer Letter",
    description:
      "Receive an official offer letter recognizing your participation and achievements in the program",
    image: "/images/letter.png",
  },
  {
    name: "Internship Certificate",
    description:
      "Earn a verified certificate upon successful completion of the internship program.",
    image: "/images/certificate.png",
  },
  {
    name: "Digital Badge",
    description:
      "Showcase your achievement with a verified digital badge for your online portfolio",
    image: "/images/badge.png",
  },
  {
    name: "LinkedIn Profile Badge",
    description:
      "Add a professional badge to your LinkedIn profile to highlight your internship experience",
    image: "/images/linkedin.png",
  },
  {
    name: "Weekly Session",
    description:
      "Participate in regular interactive sessions with industry experts and mentors",
    image: "/images/weeklySession.png",
  },
  {
    name: "Final Project",
    description:
      "Work on real-world projects to build your portfolio and gain practical experience",
    image: "/images/finalProject.png",
  },
  {
    name: "Task Evaluation",
    description:
      "Receive regular feedback and evaluation on your performance and progress",
    image: "/images/task.png",
  },
  {
    name: "Learning Resources",
    description:
      "Access comprehensive learning materials and resources to support your growth",
    image: "/images/resources.png",
  },
  {
    name: "Technical Training",
    description:
      "Get hands-on technical training in your field of interest with expert guidance",
    image: "/images/techTraining.png",
  },
];

export default function ProgramFeature() {
  return (
    <div className="text-white bg-black pb-[8rem] mt-5 px-[20px] md:px-[105px]">
      <div>
        <h1 className="text-center font-bold text-3xl">Program Features</h1>
        <p className="text-center text-lg pt-5">
          Discover the comprehensive learning experience and opportunities that
          our internship program offers to enhance
          <br /> your professional journey. Gain hands-on experience, work on
          real-world projects, and receive expert mentorship. Develop essential
          skills,
          <br /> collaborate with industry professionals, and boost your career
          prospects with our structured and immersive program.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-4 border-[1.75px] border-gray-700 rounded-2xl p-8 bg-custom-gradient-2 hover:bg-custom-gradient"
          >
            <Image src={item.image} alt="image" width={60} height={60} />
            <h1 className="font-bold text-[20px]">{item.name}</h1>
            <p className="text-center text-[16px]">{item.description}</p> {/* Centered description */}
            

          </div>
        ))}
      </div>
    </div>
  );
}
