"use client";
import React from "react";
import "./Bullet.css";
import { MouseEvent } from "react";
import "../../../components/Buttons/Button.css";
import Image from "next/image";
export default function Card() {
  const Data = [
    {
      image: "/images/im-1.png",
      field: "Technology",
      status: "Accepting Applications",
      title: "Software Development Internship",
      description:
        "A 12-week program designed for computer science students to gain practical experience in software development and engineering practices",
      Heading: "Key Objectives:",
      objectives: [
        "Master modern software development practices",
        "Build real-world applications",
        "Learn team collaboration and version control",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration: 12 weeks",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop:",
      techSkills: ["JavaScript", "React", "Node.js", "Git"],
    },

    {
      image: "/images/im-2.png",
      field: "Mobile Dev",
      status: "Accepting Applications",
      title: "Android Development Internship",
      description:
        "Learn Android app development , mobile UI/UX, and native application architecture",
      Heading: "Key Objectives",
      objectives: [
        "Build native Android applications",
        "Implement material design principles",
        "Learn App deployment processes ",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration: 6 months",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop",
      techSkills: ["Kotlin", "Android SDK", "mobile UI/UX", "Firebase"],
    },

    {
      image: "/images/im-3.png",
      field: "Data science",
      status: "Accepting Applications",
      title: "Data Science Internship",
      description:
        "Work with big data , machine learning and advanced analytics to derive meaningful insights",
      Heading: "Key Objectives",
      objectives: [
        "Analyze large dataset",
        "Build predictive models",
        "Create data visualization",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration: 3 months",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop",
      techSkills: ["Python", "Machine Learning", "SQL"],
    },

    {
      image: "/images/im-4.png",
      field: "Design",
      status: "Accepting Applications",
      title: "UI/UX Design Internship",
      description:
        "Learn user-centered design principles and create intuitive digital experiences",
      Heading: "Key Objectives",
      objectives: [
        "Create user-centered designs",
        "Conduct user research",
        "Build Interactive prototypes",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration: 4 months",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop",
      techSkills: ["Figma", "User Research", "Prototyping"],
    },

    {
      image: "/images/im-5.png",
      field: "AI/ML",
      status: "Accepting Applications",
      title: "Artificial Intelligence Internship",
      description:
        "Dive into machine learning, neural networks, and AI application development",
      Heading: "Key Objectives",
      objectives: [
        "Develop ML models",
        "Implement AI algorithms",
        "Work on real AI projects",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration: 6 months",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop",
      techSkills: ["Python", "TensorFlow", "ML Algorithms"],
    },

    {
      image: "/images/im-6.png",
      field: "Web Dev",
      status: "Accepting Applications",
      title: "Web Development Internship",
      description:
        "Build modern, responsive websites using the latest web technologies",
      Heading: "Key Objectives:",
      objectives: [
        "Create responsive websites ",
        "Learn modern frameworks",
        "Implement web best practices",
      ],
      firstIconImg: "/images/im-7.png",
      duration: "Duration :4 months",
      secIconImg: "/images/im-8.png",
      amount: "$700-$1500/month",
      skills: "Skills  You'll Develop",
      techSkills: ["HTML/CSS", "Vue.js", "TypeScript"],
    },
  ];

  const colors = [
    ["#16A34A", "#E6B736", "#6B21A8", "#FF0000"],
    ["#34D74F", "#F78930", "#FA3232", "#E1C820"],
    ["#FB0D0D", "#0EBFE3", "#48944C"],
    ["#FF7614", "#F3F4F6", "#25DD1B"],
    ["#D8C519", "#E13163", "#1FD450"],
    ["#EF1E1E", "#FF8C00", "#F13BC6"],
  ];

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
    <div className="bg-black text-white pb-20 lg:pl-16 lg:pr-16 md:pl-16 md:pr-16 pl-4 pr-4 sm:pl-16 sm:pr-16">
      <div className="flex flex-wrap justify-center gap-6">
        {Data.map((item, index) => (
          <div
            key={index}
            className="h-[600px] lg:w-[350px] md:w-[350px] w-full bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] relative"
          >
            <div>
              <Image
                src={item.image}
                width={1200}
                height={150}
                className="h-[150px] w-full"
                alt="image"
              />
            </div>

            <div className="flex justify-between p-5">
              <div className="bg-[#8C52FF] rounded-full flex justify-center item-center h-[20px] w-[60px]"
              style={{width : item.field === "Mobile Dev" || "Data Science" ? "80px" : "60px"}}>
                <p className="text-[10px] pt-[2px]">{item.field}</p>
              </div>

              <p className="text-[10px] text-[#16A34A]">{item.status}</p>
            </div>

            <div className="pl-5">
              <h1 className="font-semibold">{item.title}</h1>
              <p className="text-[13px] font-thin mt-1">{item.description}</p>
            </div>

            <div>
              <h2 className="pl-5 pt-4 text-[14px]">{item.Heading}</h2>
              <ul className="ml-7  custom-bullets">
                {item.objectives.map((objective, index) => (
                  <li key={index} className="text-[12px] list-disc">
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex mt-4 ml-3 gap-2">
              <div>
                <Image
                  src={item.firstIconImg}
                  alt="Icon 1"
                  height={20}
                  width={20}
                  className="h-[15px] w-[15px]"
                />
              </div>
              <div>
                <p className="text-[12px] ">{item.duration}</p>
              </div>
            </div>

            <div className="flex mt-2 ml-3 gap-2">
              <div>
                <Image
                  src={item.secIconImg}
                  alt="Icon 2"
                  height={20}
                  width={20}
                  className="h-[15px] w-[15px]"
                />
              </div>
              <div>
                <p className="text-[12px] ">{item.amount}</p>
              </div>
            </div>

            <div>
              <h3 className="text-[14px] mt-4 ml-5 font-semibold">
                {item.skills}
              </h3>
              <div className="flex gap-2 ml-5 ">
                {item.techSkills.map((skill, SkillsIndex) => (
                  <div
                    key={SkillsIndex}
                    style={{
                      backgroundColor: colors[index][SkillsIndex],
                      // Apply width 90px for 'Machine Learning', 'User Research', or 'ML algorithms'
                      width:
                        skill === "Machine Learning" ||
                        skill === "User Research" ||
                        skill === "ML Algorithms" ||
                        skill === "Android SDK" ||
                        skill === "mobile UI/UX"
                          ? "90px"
                          : "60px",

                      // Change text color for 'User Research'
                      color: skill === "User Research" ? "#480CE1" : "white",
                    }}
                    className="h-[15px] w-[60px] rounded-[5px] flex justify-center item-center mt-3 "
                  >
                    <p className="text-[10px]">{skill}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute bottom-4 left-5">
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
        ))}
      </div>
    </div>
  );
}
