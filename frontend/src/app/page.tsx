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
import { MdContentCopy } from "react-icons/md";
import Link from "next/link";
interface Plan {
  title: string;
  description: string;
  duration: string;
  features: string[];
  link: string;
}

const Internship: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("WEB DEVELOPMENT");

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
      link: "/Plans/EssentialPlan",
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
      link: "/Plans/MasteryPlan",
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
      link: "/Plans/GrowthPlan",
    },
  ];

  return (
    <main className="bg-black text-white  min-h-screen overflow-hidden">
      <Header/>
      {/* Toggle Switch */}
      <Hero />

      <section className="text-center bg-black py-5  md:px-[105px]">
        <h2 className=" text-[24px] font-bold mb-4 text-white">
          Our students placed in company
        </h2>
        <Morquee1 />
      </section>

      <section className="px-[20px] md:px-[105px]">
        <div className="text-center mt-[20px]">
          <button className="border-2 border-solid text-[14px] text-center md:text-[22px]  border-[#A5A5A5] px-[16px] py-[18px] rounded-full  text-white">
            Internship Domain
          </button>
          <h1 className="text-white lg:text-[60px] md:text-[50px] text-[32px]  font-bold mt-10">
            More About Internships
          </h1>
        </div>
        <Cards />
      </section>

      <EmpowerCoders />
      <section>
        <div className="text-center mt-[100px]">
          <button className=" border-2 border-solid  border-[#A5A5A5] px-6 py-4 rounded-full  text-white ">
            Internships
          </button>
          <h1 className="text-white lg:text-[60px] md:text-[50px] text-[32px] font-bold mt-10">
            Internship Durations and Plans
          </h1>
        </div>
        <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
          {/* Tabs */}
          <div className="hidden md:flex justify-center">
            <div className="bg-gray-900/50 p-2 md:rounded-full rounded-xl flex flex-col md:flex-row gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    activeTab === tab
                      ? "bg-purple-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 px-4">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 bg-gray-900/30 border shadow-lg transition-transform ${
                  index === 1
                    ? "border-gray-700 shadow-lg transform scale-205 bg-gradient-to-r from-[#000000] via-[#000000] to-[#8C52FF] " // Slight zoom out
                    : "border-gray-800 scale-95"
                }`}
                style={{
                  background:
                    index === 1
                      ? "linear-gradient(155.35deg, transparent 19.47%, transparent 68.78%, #8C52FF 98.36%)"
                      : "",
                }}
              >
                <div className="space-y-4">
                  <h3 className="lg:text-[32px] text-[24px] md:text-xl font-bold text-white">{plan.title}</h3>
                  <p className="text-gray-400  text-[16px] md:text-sm">{plan.description}</p>
                  <div className="py-4">
                    <span className="text-[48px] md:text-4xl font-bold text-white">
                      {plan.duration}
                    </span>
                    <span className="text-white-400 text-[20px] ml-2">Internship</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-white text-[24px] font-medium">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center text-[20px] text-white-400"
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
      </section>

      {/* student testimonals */}
      <section className="px-[20px] md:px-[105px] mt-16">
        <h1 className="text-white text-center lg:text-[60px] md:text-[50px] text-[32px] font-montreal font-bold pb-16">
          Students Testimonials
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div>
            <Image
              src={"/images/studentpart.png"}
              alt="student"
              width={940}
              height={550}
              className="rounded-[20px]"
            ></Image>
          </div>
          <div className="flex flex-col gap-6">
            <div className=" flex flex-col justify-center md:justify-between border-2  border-gray-600 rounded-[30px]  px-4">
              <h1 className="text-white font-bold text-2xl p-2 md:p-8">
                I&apos;m very flexible with time zone communications
              </h1>
              <Image
                src={"/images/studentpart1.png"}
                alt="student"
                width={250}
                height={400}
                className="mx-auto"
              ></Image>
            </div>
            <div className="flex flex-row border-2 border-solid border-gray-600 rounded-[30px] px-4 py-4 ">
              <div className=" flex flex-col justify-center ">
                <p className="text-gray-300 py-4">
                  I constantly try to improve
                </p>
                <h1 className="text-white font-bold lg:text-[32px] text-[24px] md:text-4xl">My tech stack</h1>
              </div>
              <div className="flex flex-col-2  md:flex-row gap-2 ml-auto md:p-0">
                <div className="flex flex-col gap-2 md:gap-6 m-2 md:m-8">
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
                    MongoDb
                  </span>
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
                    Express
                  </span>
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
                    React Js
                  </span>
                </div>
                <div className="flex flex-col gap-2 md:gap-6 md:m-8 mt-2">
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
                    web-3
                  </span>
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
                    Foundary
                  </span>
                  <span className="bg-gray-900 text-white text-[16px] text-center p-2 rounded-xl">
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
                <h1 className="bg-transparent text-white font-bold text-[20px] md:text-3xl border-2  border-[#717171] rounded-2xl p-8 mb-auto">
                  Tech enthusiast with a passion for development
                </h1>
                <Image
                  src={"/images/Frame.png"}
                  alt="frame"
                  width={200}
                  height={200}
                  className="hidden md:block relative top-[-50] ml-auto pr-8"
                ></Image>
              </div>
            </div>
            <div className="border-2  border-[#717171] rounded-2xl p-6 md:p-16  bg-gradient-to-bl from-purple-900 via-red-700 to-blue">
              <h1 className="text-white font-bold text-[20px] md:text-3xl md:pb-16">
                Do you want to project together
              </h1>
              <button className="flex items-center justify-center  md:w-[270px] gap-4 p-2 bg-gray-500 bg-opacity-20 rounded-2xl text-lg md:text-xl md:ml-16 mt-16  hover:bg-[#8C52FF] hover:text-white">
                Copy my email <MdContentCopy/>
              </button>
            </div>
          </div>
          <div className="relative bg-[url('/bgstudent.png')] md:h-[500px] lg:w-[620px] lg:h-[800px] ">
            <div className=" flex border-2 lg:w-[620px] md:h-[300px] lg:h-[400px] border-solid border-gray-700 rounded-2xl pl-8 md:py-2  flex-col gap-8 md:gap-12 lg:gap-20">
              <p className="text-gray-400 mt-8 md:mt-16 lg:mt-32">
                The Inside Scoop
              </p>
              <h1 className="text-white font-bold text-2xl mt-2 md:mt-4 lg:mt-8 pr-6">
                Currently working on a <br /> Delfi protocol
              </h1>
              <Image
                src={"/frame2.png"}
                alt="frame"
                width={280}
                height={280}
                className="relative ml-auto top-[30px] md:top-[-150px] lg:top-[-210px]"
              ></Image>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 py-8 px-[20px] md:px-[105px] ">
        <GraduateScroll />
        <div className=" flex flex-col md:justify-start justify-center gap-4 md:pl-[70px]">
          <p className="text-[#8C52FF] text-center md:text-left lg:text-[32px] md:text-[31.7px] text-[32px] font-bold mt-16 md:mt-0">Achievements</p>
          <h1 className="text-white  md:text-left lg:text-[50px] text-[24px] md:text-4xl font-bold text-center">
            ByteUprise graduates Powering Top Tech Giants
          </h1>
          <h2 className="text-gray-400 text-center md:text-left text-[16px] md:text-2xl">
          Helping and inspiring the next generation of tech leaders.
          </h2>
          <p className=" text-justify text-white  md:text-justify lg:text-[21px] md:text-[20px] text-[16px]">
          We’re a passionate team offering expert solutions in UX/UI and software
        development. Our alumni have joined top tech firms, bridging the gap between
        academics and real-world skills. Join us to elevate your career and make an
        impact in the tech world.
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
