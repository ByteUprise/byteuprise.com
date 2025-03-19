"use client";
import React, { MouseEvent } from "react";
import "../../../components/Buttons/Button.css";
import Image from "next/image";

export default function FreelancerProfiles() {
  const freelancers = [
    {
      image: "/j1.png",
      name: "Sarah Wilson",
      position: "Senior Frontend Developer",
      skills: ["React", "TypeScript", "JavaScript", "TailwindCSS"],
      description:
        "8+ years of experience building scalable web applications. Passionate about creating intuitive user interfaces and optimizing performance.",
      rate: "$85/hr",
    },
    {
      image: "/j6.png",
      name: "Michael Chen",
      position: "UI/UX Designer",
      skills: ["Figma", "Adobe XD", "Prototyping", "Design Systems"],
      description:
        "Award-winning designer specializing in user-centered design solutions. Created interfaces for Fortune 500 companies and startups alike.",
      rate: "$75/hr",
    },
    {
      image: "/j2.png",
      name: "Emily Rodriguez",
      position: "Backend Developer",
      skills: ["Node.js", "Python", "AWS", "MongoDB"],
      description:
        "Experienced in building robust backend systems and APIs. Strong focus on scalability and microservices architecture.",
      rate: "$95/hr",
    },
    {
      image: "/j3.png",
      name: "David Smith",
      position: "Product Manager",
      skills: ["Agile", "Scrum", "Strategy", "Leadership"],
      description:
        "10+ years experience in product management. Led successful launches for SaaS products and mobile applications.",
      rate: "$90/hr",
    },
    {
      image: "/j4.png",
      name: "Jessica Lee",
      position: "Full Stack Developer",
      skills: ["Vue.js", "Django", "PostgreSQL", "Docker"],
      description:
        "Full stack developer with expertise in both frontend and backend technologies. Specialized in building complete web solutions.",
      rate: "$88/hr",
    },
    {
      image: "/j5.png",
      name: "Alex Kumar",
      position: "DevOps Engineer",
      skills: ["Kubernetes", "Jenkins", "Terraform", "Azure"],
      description:
        "DevOps expert with a strong focus on automation and CI/CD pipelines. Experienced with cloud infrastructure and security.",
      rate: "$92/hr",
    },
  ];

  const skillColors = [
    "#EF1C1C", "#22C55E", "#8C52FF", "#3B82F6", "#EAB308", "#F601F2"
  ];

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    ripple.style.left = "30%";
    ripple.style.top = "20%";
    ripple.classList.add("animate-ripple");
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;
    ripple.classList.remove("animate-ripple");
  };

  return (
    <div className="bg-black text-white lg:px-12 pb-5 md:px-16 sm:px-16 px-[20px]">
      <div className="flex flex-wrap justify-center gap-4">
        {freelancers.map((freelancer, index) => (
          <div
            key={index}
            className="h-auto w-full lg:w-[32%] md:w-[45%] flex flex-col items-start p-4 py-10 px-6 bg-custom-gradient-2 border-t-[#8C52FF]  border border-gray-500 hover:bg-custom-gradient relative"
          >
            <div className="flex items-center gap-4">
              <Image
                src={freelancer.image}
                alt={freelancer.name}
                className="w-16 h-16 rounded-full border-2 border-black"
                width={64}
                height={64}
              />
              <div>
                <h2 className="text-xl font-semibold">{freelancer.name}</h2>
                <p className="text-white">{freelancer.position}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {freelancer.skills.map((skill, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 text-[10px] rounded-full text-white`}
                  style={{
                    backgroundColor: skillColors[index % skillColors.length], // Apply color from skillColors based on freelancer index
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-3 m-3 text-gray-300 text-x1">{freelancer.description}</p>
            <div className="mt-4 flex flex-col items-start gap-2">
              {/* Rate (Salary) */}
              <span className="text-lg font-bold text-purple-700">
                {freelancer.rate}
              </span>

              {/* Apply Now Button */}
              <div className="mt-4 flex flex-col items-start gap-2 w-fit mx-auto">
                <div className="w-full flex justify-center absolute bottom-2 left-0">
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-28 lg:px-32 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                  >
                    <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                    Hire Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
