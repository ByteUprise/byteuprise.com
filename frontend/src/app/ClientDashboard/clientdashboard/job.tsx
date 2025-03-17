"use client";
import React from "react";
import { MouseEvent } from "react";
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
    'bg-red-500',
    'bg-green-500',
    'bg-blue-500',
    'bg-yellow-500',
   
    
  ];
  
// function getColorForSkill(skillColors) {
//   let hash = 0;
//   for (let i = 0; i < skillColors.length; i++) {
//     hash = skillColors.charCodeAt(i) + ((hash << 5) - hash);
//   }
//   const index = Math.abs(hash) % skillColors.length;
//   return skillColors[index];
// }


  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector(".ripple") as HTMLElement;

    // Center the ripple effect on the button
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
     
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {freelancers.map((freelancer, index) => (
          
          <div
            key={index}
            className="h-auto bg-custom-gradient-2 border-t-[#8C52FF] border-r-[#8C52FF] border-l-[#1F2937] border-b-[#1F2937]
             hover:bg-custom-gradient border lg:w-[450px] flex flex-col items-start p-4 py-8 ">
            <div className="flex items-center  gap-4">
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
                <span key={i} className={`px-3 py-1 text-sm rounded-full text-white ${skillColors}`}>
                  {skill}
                </span>
              ))}
            </div>

            <p className="mt-3 m-3 text-gray-300 text-x1">{freelancer.description}</p>
            <div className="mt-4 flex flex-col items-start gap-2">
  {/* Rate (Salary) */}
  <span className="text-lg items-start font-bold text-purple-700">
    {freelancer.rate}
  </span>

  {/* Apply Now Button */}
  <div className="mt-4 flex flex-col items-start gap-2 w-fit mx-auto">
  {/* Apply Now Button Wrapper (Ensures Centering) */}
  <div className="w-full flex justify-center">
    <button
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-28 py-2 rounded-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
    >
      <span className="ripple absolute w-[100%] h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
      Apply Now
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
