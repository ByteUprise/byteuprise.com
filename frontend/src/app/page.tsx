"use client";
import MarqueeScroll from "@/components/morquee";
import { useState } from "react";
import Image from "next/image";
import Footer from "@/components/footer";
import Morquee1 from "@/components/morquee1";
import Cards from "@/components/Internship/cards";
import SpecificQue from "@/components/Internship/specificquestions";
import ByteupriseNews from "@/components/Internship/byteupriseNews";
import Faq from "@/components/Internship/faq";
import Hero from "@/components/Hero";
import Header from "@/components/Header/Header";
import GraduateScroll from "@/components/graduateScroll";
import EmpowerCoders from "@/components/EmpowerCoders";
import Benefits from "@/components/services/ExperienceKeyBenefits";
import Link from "next/link";
import { useEffect,useRef } from "react";
interface Plan {
  title: string;
  description: string;
  duration: string;
  features: string[];
  link: string;
}

const Internship: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("WEB DEVELOPMENT");
  
   const containerRef = useRef<HTMLDivElement>(null);
   
     useEffect(() => {
       const container = containerRef.current;
   
       if (container) {
         const animationDuration = 40; // Adjust duration (seconds) for slower/faster scrolling
   
         // Add animation styles dynamically
         const style = document.createElement("style");
         style.innerHTML = `
           @keyframes scrollLoop {
             0% { transform: translateX(0); }
             100% { transform: translateX(-50%); }
           }
           .scroll-container {
             display: flex;
             width: max-content;
             animation: scrollLoop ${animationDuration}s linear infinite;
             animation-play-state: running; /* Default state */
           }
           .scroll-container:hover {
             animation-play-state: paused; /* Pause animation on hover */
           }
         `;
         document.head.appendChild(style);
   
         return () => {
           document.head.removeChild(style); // Clean up styles on component unmount
         };
       }
     }, []);
  const tabs: string[] = [
    "WEB DEVELOPMENT",
    "SOFTWARE DEVELOPMENT",
    "APP DEVELOPMENT",
    "MACHINE LEARNING",
    "VIEW ALL",
  ];

  const plans: Plan[] = [
    {
      title: "Essential Plan  ",
      description:
        " Basic training and practical experience.",
      duration: "1 month",
      features: [
        "Basic technical skills ",
        "Problem-solving",
        "Professional confidence  ",
        "Normal Projects",
      ],
      link: "/internshipplans/essential-plan",
    },
    {
      title: "Basic Plan  ",
      description:
        "Build hands-on expertise through projects, workshops, and capstone experiences.",
      duration: "2 month",
      features: [
        "Basic technical skills ",
        "Problem-solving",
        "Professional confidence  ",
        "Normal Projects",
      ],
      link: "/internshipplans/basic-plan",
    },
    {
      title: " Mastery Plan",
      description:
        "Advanced skills, comprehensive project work, and live projects.",
      duration: "6 month",
      features: [
        "Advanced technical expertise",
        "Real project experience",
        " High employability",
        "Live Projects", 
      ],
      link: "/internshipplans/mastery-plan",
    },
    {
      title: "Growth Plan",
      description:
        " In-depth training, hands-on experience, and live projects.",
      duration: "3 month",
      features: [
        "Advanced technical skills",
        "Real project experience",
        "Job-ready confidence",
        "Live Projects",
      ],
      link: "/internshipplans/growth-plan",
    },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen overflow-x-hidden">
      <Header/>
      {/* Toggle Switch */}
      <Hero />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:px-10">
        <figure>
          <Image
            src="https://images.pexels.com/photos/4622108/pexels-photo-4622108.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Indian students studying together with a laptop on a college campus"
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-auto w-full rounded-3xl object-cover shadow-sm"
          />
          <figcaption className="mt-2 text-xs text-gray-500">Stock photo: Indian students on campus (Pexels).</figcaption>
        </figure>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Learn, build and grow with ByteUprise</h2>
          <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
            Explore structured courses on our learning platform, or join an internship to build real projects with mentorship. ByteUprise is based in Nagpur, Maharashtra.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="https://learn.byteuprise.org" className="rounded-full bg-[#6D28D9] px-6 py-3 font-medium text-white hover:bg-[#8C52FF]">Explore Courses</Link>
            <Link href="/internshipplans" className="rounded-full border border-[#6D28D9] px-6 py-3 font-medium text-[#6D28D9] hover:bg-purple-50">View Internships</Link>
          </div>
        </div>
      </section>

      <section className="text-center bg-white py-5 px-4 md:px-[105px]">
        <h2 className=" md:text-[60px] text-[32px] text-center font-bold mb-4 text-gray-900">
          Skills for real companies
        </h2>
        <Morquee1 />
      </section>

      <section className="px-[20px] md:px-[105px]">
        <div className="text-center mt-[20px]">
          <button className="border-2 border-solid text-[14px] text-center md:text-[22px]  border-[#A5A5A5] px-[16px] py-[18px] rounded-full  text-gray-900">
            Internship Domain
          </button>
          <h1 className="text-gray-900 lg:text-[60px] md:text-[50px] text-[32px]  font-bold mt-10">
            More About Internships
          </h1>
        </div>
        <Cards />
      </section>

      <EmpowerCoders />
      <section>
        <div className="text-center mt-[100px]">
          <button className=" border-2 border-solid  border-[#A5A5A5] px-6 py-4 rounded-full  text-gray-900 ">
            Internships
          </button>
          <h1 className="text-gray-900 lg:text-[60px] md:text-[50px] text-[32px] font-bold mt-10">
            Internship Durations and Plans
          </h1>
        </div>
        <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
          {/* Tabs */}
          <div className="hidden md:flex justify-center">
            <div className="bg-gray-100 p-2 md:rounded-full rounded-xl flex flex-col md:flex-row gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    activeTab === tab
                      ? "bg-purple-600 text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="relative"  ref={containerRef}>
          <div className="scroll-container flex flex-row gap-8 md:gap-16 px-4 overflow-x-hidden ">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 bg-white border-gray-200 shadow-lg transition-transform w-[300px] md:w-[350px]`}
                
              >
                <div className="space-y-4">
                  <h3 className="lg:text-[32px] text-[24px] md:text-xl font-bold text-gray-900">{plan.title}</h3>
                  <p className="text-gray-600  text-[16px] md:text-sm">{plan.description}</p>
                  <div className="py-4">
                    <span className="text-[48px] md:text-4xl font-bold text-gray-900">
                      {plan.duration}
                    </span>
                    <span className="text-gray-600 text-[20px] ml-2">Internship</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-900 text-[24px] font-medium">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center text-[20px] text-gray-600"
                        >
                          <span className="mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={plan.link}>
                  <div className="mt-6 flex justify-center"></div>
                  <div className="mt-6 flex justify-center"></div>
                    <button
                    className="w-full max-w-[300px] sm:w-[250px] md:w-[300px] h-[40px] py-2 px-4  rounded-full font-medium border  border-2 border-purple-600 text-purple-400 hover:bg-[#8c52ff] hover:text-white hover:scale-102 flex flex-row justify-center items-center px-6 py-4 gap-2 isolate w-[300px] h-[40px] rounded-[40px] flex-none order-1 self-stretch flex-grow-0"
                  >
                    Read more
                  </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* student testimonals */}
      <section className="px-[20px] md:px-[105px] mt-16">
        <h1 className="text-gray-900 text-center lg:text-[60px] md:text-[50px] text-[32px] font-montreal font-bold pb-16">
          Projects & Technologies
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div>
            <Image
              src={"/images/studentpart.png"}
              alt="Student learning with ByteUprise"
              width={940}
              height={550}
              className="rounded-[20px]"
            ></Image>
          </div>
          <div className="flex flex-col gap-6">
            <div className=" flex flex-col justify-center md:justify-between border-2  border-gray-200 rounded-[30px]  px-4">
              <h1 className="text-gray-900 font-bold text-2xl p-2 md:p-8">
              I easily adapted to different time zones, making teamwork smooth and efficient during my remote internship.
              </h1>
              <Image
                src={"/images/studentpart1.png"}
                alt="Student learning with ByteUprise"
                width={250}
                height={400}
                className="mx-auto"
              ></Image>
            </div>
            <div className="flex flex-row border-2 border-solid border-gray-200 rounded-[30px] px-4 py-4 ">
              <div className=" flex flex-col justify-center ">
                
                <h1 className="text-gray-900 font-bold lg:text-[32px] text-[24px] md:text-4xl"> My Internship Projects at ByteUprise</h1>
              </div>
              <div className="flex flex-col-2  md:flex-row gap-2 ml-auto md:p-0">
                <div className="flex flex-col gap-2 md:gap-6 m-2 md:m-8">
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    MongoDb
                  </span>
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    Express
                  </span>
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    React Js
                  </span>
                </div>
                <div className="flex flex-col gap-2 md:gap-6 md:m-8 mt-2">
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    web-3
                  </span>
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    Foundary
                  </span>
                  <span className="bg-purple-50 text-gray-900 border border-purple-100 text-[16px] text-center p-2 rounded-xl">
                    solidatary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <MarqueeScroll />

        {/* Tech Enthusiast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-12">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex md:h-[203px]">
              <div className="relative p-4">
                <h1 className="bg-transparent text-gray-900 font-bold text-[20px] md:text-3xl border-2  border-[#717171] rounded-2xl p-8 mb-auto">
                Hands-on learning. Real-world impact. 
                </h1>
                <Image
                  src={"/images/Frame.png"}
                  alt=""
                  width={200}
                  height={200}
                  className="hidden md:block relative top-[-50] ml-auto pr-8"
                ></Image>
              </div>
            </div>
            <div className="border-2  border-[#717171] rounded-2xl p-6 md:p-12   bg-gradient-to-bl from-purple-900 via-red-700 to-blue">
              <h1 className="text-white font-bold text-[20px] md:text-3xl md:pb-16">
              Let&apos;s Collaborate — Even Without an Internship! 
              </h1>
              <p className="text-white">Startups, students, freelancers — we&apos;re open for collaboration!</p>
              <button className="   p-2 bg-gray-500 bg-opacity-20 rounded-2xl text-lg md:text-xl md:ml-16 mt-16  hover:bg-[#8C52FF] hover:text-white">
                Start your project
              </button>
            </div>
          </div>
          <div className="relative bg-[url('/bgstudent.png')] md:h-[500px] lg:w-full lg:max-w-[620px] ">
            <div className=" flex border-2 lg:w-full lg:max-w-[620px] md:h-[400px] border-solid border-gray-200 rounded-2xl pl-8 md:py-2  flex-col gap-8">
              <h1 className=" text-gray-900 font-bold text-2xl mt-8 ">
              Web Development Projects
              </h1>
              <p className="text-gray-600 mt-2 pr-6">
              Interns are currently building dynamic websites using HTML, CSS, JavaScript, and React. From business landing pages to full-stack web apps — it’s all real, hands-on work.
              </p>
              <p className="text-gray-900 font-bold text-2xl ">Live projects. Real clients. Industry-ready skills.</p>
              <Image
                src={"/frame2.png"}
                alt=""
                width={280}
                height={280}
                className="relative ml-auto top-[30px] md:top-[-40px]"
              ></Image>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 py-8 px-[20px] md:px-[105px] ">
        <GraduateScroll />
        <div className=" flex flex-col md:justify-start justify-center gap-4 md:pl-[70px]">
          <p className="text-[#8C52FF] text-center md:text-left lg:text-[32px] md:text-[31.7px] text-[32px] font-bold mt-16 md:mt-0">Achievements</p>
          <h1 className="text-gray-900  md:text-left lg:text-[50px] text-[24px] md:text-4xl font-bold text-center">
          ByteUprise Graduates Fueling the Future of Tech
          </h1>
          <h2 className="text-gray-600 text-center md:text-left text-[16px] md:text-2xl">
          Empowering and inspiring the next generation of tech innovators and leaders.
          </h2>
          <p className=" text-justify text-gray-900  md:text-justify lg:text-[21px] md:text-[20px] text-[16px]">
          At ByteUprise, students learn by building: hands-on projects, mentorship and flexible learning designed to develop industry-ready skills.

          </p>
        </div>
      </div>

      {/* experience benifits */}

      <Benefits />
      <Faq />
      <ByteupriseNews />
      <SpecificQue /> 
      <Footer />
    </main>
  );
};
export default Internship;
