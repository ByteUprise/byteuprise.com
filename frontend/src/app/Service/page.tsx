"use client"
import Footer from '@/components/footer'
import Header from '@/components/Header/Header';
import Future from '@/components/services/Shaping_future_business';
import ValuePage from '@/components/services/FromVisionValuepage';
import ServicesPage from '@/components/services/ServicesAndTechWithMeets'
import Empowering from '@/components/services/EmpoweringBusinesses';
import Plan from '@/components/services/plans';
import Benefits from '@/components/services/ExperienceKeyBenefits';
import ByteupriseNews from '@/components/Internship/byteupriseNews';
import SpecificQue from '@/components/Internship/specificquestions';

import { useCallback, useEffect, useRef, useState, MouseEvent } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [hover, setHover] = useState(false);
  const [isInternship, setIsInternship] = useState(false); // Set to false for services
  const [currentTech, setCurrentTech] = useState(0);
  const router = useRouter();
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const technologies: string[] = [
    "WEB DEVELOPMENT",
    "PYTHON",
    "ARTIFICIAL INTELLIGENCE",
    "CYBER SECURITY",
    "MACHINE LEARNING",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % technologies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [technologies.length]);

   useCallback((e: MouseEvent) => {
    const buttons = Object.values(buttonRefs.current);
    buttons.forEach((button) => {
      if (button) {
        const x = (e.clientX / window.innerWidth) * 100 / 2;
        const y = (e.clientY / window.innerHeight) * 100 / 2;
        button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    });
  }, []);

  const internshipButtons = [
    { name: "Python", angle: 600, class: 'float1' },
    { name: "Data Science", angle: 14, class: 'float2' },
    { name: "AI Development", angle: 100, class: 'float3' },
    { name: "Cyber Security", angle: 335, class: 'float4' },
    { name: "Software Development", angle: 175, class: 'float5' },
    { name: "Web Development", angle: 205, class: 'float6' },
    { name: "Graphics Designer", angle: 400, class: 'float7' },
    { name: "Machine Learning", angle: 505, class: 'float8' },
    { name: "UI/UX Designer", angle: 310, class: 'float9' },
  ];

  const serviceButtons = [
    { name: "UI/UX Designer", angle: 670, class: 'float1' },
    { name: "Machine Learning development", angle: 40, class: 'float2' },
    { name: "DevOps Sevices", angle: 150, class: 'float3' },
    { name: "Mobile Application Development", angle: 340, class: 'float4' },
    { name: "E-Commerce solutions", angle: 225, class: 'float5' },
    { name: "Blockchain Development", angle: 260, class: 'float6' },
    { name: "ML and AI solutions", angle: 460, class: 'float7' },
    { name: "Data Analytics & Power BI", angle: 550, class: 'float8' },
    { name: "Digital Marketing &SEO", angle: 370, class: 'float9' },
  ];

  const calculatePosition = (angle: number, radius = 230) => ({
    left: `calc(45% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
    top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
    transform: "translate(-50%, -50%)",
  });

  const handleNavigation = (page: string) => {
    setIsInternship(page === ''); // Set to true if navigating to Internship page
    router.push(`/${page}`);
  };

  return (
    <div className=' bg-white text-gray-900  min-h-screen overflow-hidden'>
      <Header />
      <div>
      <main className="min-h-screen mt-16 " style={{ backgroundImage: "url('/images/Property 1=Variant2.png')" }}>
        <div className="flex justify-center pt-4">
          <div className="relative inline-flex w-[248px] md:w-[276px] h-[45px] md:h-[61px] bg-zinc-900 rounded-full p-1  shadow-lg">
            <button
              className={`px-6 text-center py-2 rounded-full text-[10px] md:text-sm  relative z-10 ${isInternship ? "text-gray-900" : "text-gray-400"}`}
              onClick={() => handleNavigation('')}
            >
              INTERNSHIPS
            </button>
            <button
              className={`px-6 text-center py-2 rounded-full text-[10px] md:text-sm  transition-all duration-200 relative z-10 ${!isInternship ? "text-gray-900" : "text-gray-400"}`}
              onClick={() => handleNavigation('Service')}
            >
              SERVICES
            </button>
            <div
              className="absolute inset-0 w-[120px] md:w-[134px] h-[35px] md:h-[51px] my-auto py-[5px] bg-[#8357DA] rounded-full transition-transform duration-200"
              style={{ transform: `translateX(${isInternship ? "0%" : "100%"})` }}
            />
          </div>
        </div>
        {/* Hero Section */}
        <div className="container px-[20px] md:px-[105px]">
          <div className="flex  flex-col-reverse md:grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            {/* Left Column */}
            <section className="md:relative  pt-2 lg:pt-0 pb-14 md:w-[1134px]">
              <h1 className="uppercase  text-center sm:text-left text-[40px] md:text-[70px] leading-tight font-bold inter-800 text-gray-900 italic pt-2">
              DISCOVER, EXPLORE, AND {" "}
                <span className="inter-100-italic text-gray-900 font-normal">EXPERIENCE </span>
                MORE <br />{" "}
                <span className="text-[#8357DA] transition-all duration-500   font-normal">
                  {technologies[currentTech]}
                </span>
              </h1>
              <p className="pt-12 text-center md:text-left text-[16px] inter-100 text-gray-400 md:text-lg font-Roboto">
                  Start your journey with ByteUprise and witness the transformation!<br className="hidden md:block"  />
                  Your dreams become life skills, and your aspirations evolve into expertise. <br className="hidden md:block" />
                  Join us to help make your dreams a reality.
              </p>
              <div className="flex justify-center md:justify-start py-8">
                <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-[#8357DA] px-5 text-xs py-2 mr-6 hover:bg-[#8357DA] hover:text-white transition-all duration-300"
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  Read More
                  <i
                    className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                      }`}
                  />
                </button>
                <button
                  className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-gray-900"
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  Contact Us
                  <i
                    className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                      }`}
                  />
                </button>
              </div>
              <div className=" hidden md:flex items-center  border-[1.5px] border-[#8357DA] rounded-s-full rounded-e-full md:w-[26rem] h-[60px] py-3 mt-6">
                <section className="relative w-36 ms-3">
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud1.jpeg')] bg-cover bg-center absolute left-0 top-[-16px]"></div>
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud2.jpeg')] bg-cover bg-center absolute left-4 top-[-16px]"></div>
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud3.jpeg')] bg-cover bg-center absolute left-8 top-[-16px]"></div>
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud4.jpeg')] bg-cover bg-center absolute left-12 top-[-16px]"></div>
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud5.jpeg')] bg-cover bg-center absolute left-16 top-[-16px]"></div>
                  <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud6.jpeg')] bg-cover bg-center absolute left-20 top-[-16px]"></div>
                </section>
                <section className="text-gray-900">
                  <h3>Internships and services, Nagpur, Maharashtra</h3>
                </section>
              </div>
            </section>

            {/* Right Column */}
            <section className="md:block hidden relative right-[-100px] h-[00px] pb-6 md:mb-[100px] ">
              <button
                onClick={() => setIsInternship(!isInternship)}
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl py-4 px-10  border-2 rounded-s-[40px] rounded-e-[40px] border-dashed text-gray-900 border-gray-300 font-bold cursor-pointer mt-6"
              >
                {isInternship ? "Internships" : "Services"}
              </button>

              {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
                <button
                  key={index}
                  ref={(ref) => {
                    if (ref) {
                      buttonRefs.current[button.name.toLowerCase()] = ref;
                    }
                  }}
                  className={` ${button.class} floating animated-button absolute border-[1.2px] w-[220px] text-m border-gray-600 text-gray-900 hover:text-xl hover:bg-purple-400 hover:w-[300px] hover:h-[50px] hover:border-[#8357DA] hover:border-[3px] shadow-md hover:shadow-lg hover:shadow-purple-500/30 hover:px-8 px-6 py-3 rounded-s-3xl rounded-e-3xl mr-4 transition-all duration-500 overflow-hidden mt-12`}
                  style={calculatePosition(button.angle)}
                >
                  {button.name}
                </button>
              ))}
            </section>

            <section className="block md:hidden  relative md:h-[500px]  pb-6 md:mb-[100px] md:mr-[100px] mt-36">
            <h1 className="relative top-[-100px] text-gray-900 text-center font-bold text-[42px]">We Offers</h1>
            <button
              onClick={() => setIsInternship(!isInternship)}
              className="absolute left-1/2 top-[-30px]  transform -translate-x-1/2 -translate-y-1/2 text-[42px] px-6  border-2 rounded-s-[40px] rounded-e-[40px] border-dashed text-gray-900 border-gray-300 font-bold cursor-pointer mt-6"
            >
              {isInternship ? "Internships" : "Services"}
            </button>
           <div className="flex flex-wrap flex-shrink-0 justify-center gap-2">
            {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
              <button
                key={index}
                ref={(ref) => {
                  if (ref) {
                    buttonRefs.current[button.name.toLowerCase()] = ref;
                  }
                }}
                className={` ${button.class}  animated-button hover:scale-100  border-[1.2px]  text-[14px] border-gray-600 text-gray-900 hover:text-[20px] hover:bg-purple-400  hover:border-[#8357DA] hover:border-[3px] shadow-md hover:shadow-lg hover:shadow-purple-500/30  px-2 py-2 rounded-s-3xl rounded-e-3xl  transition-all duration-500 overflow-hidden`}
              >
                {button.name}
              </button>
            ))}
            </div>
          </section>
          </div>
        </div>

      </main>
      </div>
      <Future />
      <ValuePage />
      <ServicesPage />
      <Empowering />
      <Plan />
      <Benefits />
      <ByteupriseNews />
      <SpecificQue />
      <Footer />
    </div>
  );
};
