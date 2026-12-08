"use client";
import { useCallback, useEffect, useRef, useState, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import '../styles/floating.css';
import Link from "next/link";

export default function Hero() {
  const [hover, setHover] = useState(false);
  const [isInternship, setIsInternship] = useState(true);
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
    { name: "Web Development", angle: 600 ,class:'float1',link:'/InternshipDomain/web-development'},
    { name: "Python", angle: 14,class:'float2',link:'/InternshipDomain/python-programing'},
    { name: "AI Development", angle: 100,class:'float3',link:'/InternshipDomain/ai'},
    { name: "Cyber Security", angle: 335,class:'float4',link:'/InternshipDomain/cybersecurity' },
    { name: "UI/UX Designer", angle: 175,class:'float5',link:'/InternshipDomain/uiux-design' },
    { name: "Data Science", angle: 205,class:'float6',link:'/InternshipDomain/datascience' },
    { name: "Java Programming", angle: 400 ,class:'float7',link:'/InternshipDomain/java-programing'},
    { name: "Machine Learning", angle: 505,class:'float8',link:'/InternshipDomain/machinelearning' },
    { name: "Software Development", angle: 310,class:'float9',link:'/InternshipDomain/software-development' },
  ];

  const serviceButtons = [
    { name: "UI/UX Designer", angle: 670 ,class:'float1',link:'/InternshipDomain/web-development'},
    { name: "UI/UX Designer", angle: 40 ,class:'float2',link:'/InternshipDomain/web-development'},
    { name: "UI/UX Designer", angle: 150,class:'float3',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 340,class:'float4',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 225,class:'float5',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 260,class:'float6',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 460,class:'float7',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 550,class:'float8',link:'/InternshipDomain/web-development' },
    { name: "UI/UX Designer", angle: 370,class:'float9',link:'/InternshipDomain/web-development' },
  ];

  const calculatePosition = (angle: number,  radius = 230) => ({
    left: `calc(45% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
    top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
    transform: "translate(-50%, -50%)",
  })


  const handleNavigation = (page: string) => {
    setIsInternship(page === '');
    router.push(`/${page}`);
  };

  return (

  <div>
    <main className="mx-auto min-h-screen w-full max-w-[1400px] overflow-x-hidden bg-white px-4 text-gray-900 sm:px-6 lg:px-8 mt-[88px] sm:mt-[96px]">
      <div className="flex justify-center pt-4">
        <div className="relative inline-flex w-[249px] md:w-[278px] h-[45px] md:h-[61px] bg-gray-100 rounded-full p-1 shadow-lg">
          <button
            className={`px-6 text-center py-2 rounded-full text-[10px] md:text-sm font-medium relative z-10 ${
              isInternship ? "text-white" : "text-gray-600"
            }`}
            onClick={() => handleNavigation('')}
          >
            INTERNSHIPS
          </button>
          <button
            className={`px-10 py-2 rounded-full text-[10px] sm:text-sm font-medium transition-all duration-200 relative z-10 ${
              !isInternship ? "text-white" : "text-gray-600"
            }`}
            onClick={() => handleNavigation('Service')}
          >
            SERVICES
          </button>

          <div
            className="absolute inset-0 w-[120px] md:w-[132px] ml-[6px] h-[35px] md:h-[51px] my-auto pd-[5px]  pt-[5px] px-[6px]  bg-[#8357DA] rounded-full transition-transform duration-200"
            style={{ transform: `translateX(${isInternship ? "0%" : "100%"})` }}
          />
        </div>
      </div>   

      {/* Hero Section */}
      <div className="mx-auto w-full max-w-[1240px] px-0 sm:px-4">
        <div className="flex  flex-col-reverse md:grid md:grid-cols-2 gap-4 items-center">
        {/* Left Column */}
        <section className="w-full max-w-2xl pb-14 pt-2 lg:pt-0">
            <h1 className="uppercase text-[clamp(1.75rem,9vw,2.5rem)] break-words text-center sm:text-left leading-tight lg:text-[70px] font-bold inter-800 text-gray-900 italic  pt-2">
            Discover,<span className=" font-normal"> <i>Explore,</i></span> and Experience More < br/>{" "}
              <span className="text-[#8357DA] transition-all duration-500   font-normal">
                {technologies[currentTech]}
              </span>
            </h1>
            <p className="pt-12 inter-100 text-gray-600 text-center sm:text-left text-[18px] md:text-lg">
              
              Start your journey with ByteUprise and witness the transformation!<br className="hidden md:block"  />
              Your dreams become life skills, and your aspirations evolve into expertise. <br className="hidden md:block" />
              Join us to help make your dreams a reality.
            </p>
            <div className="flex  justify-center sm:justify-start  py-8">
              <Link href="/internshipplans">
              <button className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-[#8357DA] px-5 text-[14px] md:text-[18px] py-2 mr-6 hover:bg-[#8357DA] hover:text-white transition-all duration-300"
               onMouseEnter={() => setHover(true)}
               onMouseLeave={() => setHover(false)}
               >
                Explore Internships
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
              </Link>
              <Link href="https://learn.byteuprise.org">
              <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-full px-4  text-[14px] md:text-[18px] py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-gray-900"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                Courses
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
              </Link>
            </div>
            <div className="hidden  md:flex items-center  border-[1.5px] border-[#8357DA] rounded-s-full rounded-e-full md:w-[26rem] h-[60px] py-3 mt-6">
              <section className="relative w-36 ms-3">
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud1.jpeg')] bg-cover bg-center absolute left-0 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud2.jpeg')] bg-cover bg-center absolute left-4 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud3.jpeg')] bg-cover bg-center absolute left-8 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud4.jpeg')] bg-cover bg-center absolute left-12 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud5.jpeg')] bg-cover bg-center absolute left-16 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud6.jpeg')] bg-cover bg-center absolute left-20 top-[-16px]"></div>
              </section>
              <section className="text-gray-900">
                <h3>Students across India
                </h3>
              </section>
            </div>
          </section>

          {/* Right Column */}
          <section className="hidden md:block right-0 relative md:h-[600px] pb-6 md:mb-[100px] ">
            <button
              onClick={() => setIsInternship(!isInternship)}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl py-4 px-10  border-2 rounded-s-[40px] rounded-e-[40px] border-dashed text-[#6D28D9] border-[#8C52FF] bg-white font-bold cursor-pointer mt-6"
            >
              {isInternship ? "Internships" : "Services"}
            </button>

            {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
              <Link href={button.link} key={index}>
              <button
                
                ref={(ref) => {
                  if (ref) {
                    buttonRefs.current[button.name.toLowerCase()] = ref;
                  }
                }}
                className={` ${button.class} floating animated-button absolute border-[1.2px] w-[220px] text-m border-gray-300 bg-white text-gray-900 hover:text-xl hover:bg-purple-400 hover:w-[300px] hover:h-[50px] hover:border-[#8357DA] hover:border-[3px] shadow-md hover:shadow-lg hover:shadow-purple-500/30 hover:px-6 px-4 py-3 rounded-s-3xl rounded-e-3xl mr-4 transition-all duration-500 overflow-hidden mt-12`}
                style={calculatePosition(button.angle)}
              >
                {button.name}
              </button>
              </Link>
            ))}
          </section>
        
          <section className="block md:hidden  relative md:h-[500px]  pb-6 md:mb-[100px] md:mr-[100px] mt-36">
            <h1 className="relative top-[-100px] text-gray-900 text-center font-bold text-[clamp(1.75rem,9vw,2.625rem)]">What We Offer</h1>
            <button
              onClick={() => setIsInternship(!isInternship)}
              className="absolute left-1/2 top-[-30px]  transform -translate-x-1/2 -translate-y-1/2 text-[clamp(1.5rem,8vw,2.625rem)] px-6  border-2 rounded-s-[40px] rounded-e-[40px] border-dashed text-[#6D28D9] border-[#8C52FF] bg-white font-bold cursor-pointer mt-6"
            >
              {isInternship ? "Internships" : "Services"}
            </button>
           <div className="flex flex-wrap flex-shrink-0 justify-center gap-2 ">
            {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
              <button
                key={index}
                ref={(ref) => {
                  if (ref) {
                    buttonRefs.current[button.name.toLowerCase()] = ref;
                  }
                }}
                className={` ${button.class}  animated-button hover:scale-150  border-[1.2px]  text-[14px] border-gray-300 bg-white text-gray-900 hover:text-xl hover:bg-purple-400  hover:border-[#8357DA] hover:border-[3px] shadow-md hover:shadow-lg hover:shadow-purple-500/30  px-2 py-2 rounded-s-3xl rounded-e-3xl  transition-all duration-500 overflow-hidden`}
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
  );
};
