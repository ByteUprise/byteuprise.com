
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
interface Plan {
  title: string;
  description: string;
  duration: string;
  features: string[];
}

const Internship: React.FC = () => {
  const [hover, setHover] = useState(false);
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
      title: "Essentail",
      description:
        "A short-term program ideal for gaining basic exposure and hands-on experience in specific domains.",
      duration: "1 month",
      features: [
        "All analytics features",
        "Up to 250,000 tracked visits",
        "Normal support",
        "Normal Projects",
      ],
    },
    {
      title: "Mystery",
      description:
        "A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship.",
      duration: "6 month",
      features: [
        "All analytics features",
        "Up to 250,000 tracked visits",
        "Normal support",
        "Live Projects",
      ],
    },
    {
      title: "Essentail",
      description:
        "A medium-term internship offering a more in-depth learning experience, including real-world projects.",
      duration: "3 month",
      features: [
        "All analytics features",
        "Up to 250,000 tracked visits",
        "Normal support",
        "Live Projects",
      ],
    },
  ];

<<<<<<< HEAD


  const [gradientPosition, setGradientPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: { target: { getBoundingClientRect: () => any; }; clientX: number; clientY: number; }) => {
    // Get mouse position relative to the div
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left; // x-coordinate within the div
    const y = e.clientY - rect.top; // y-coordinate within the div

    setGradientPosition({ x, y });
  };
=======
 

 
>>>>>>> 3d3c4cc0793a25f69cdf54f1f64ea9cbcdb983fc


  const ExperienceBenifits = [
    {
      logo: "/images/experience.png",
      title: "Real -  Time Update",
      description:
        "With framer template,you can easily get more user data from your website and app.",
    },
    {
      logo: "/images/experience.png",
      title: "Real -  Time Update",
      description:
        "With framer template,you can easily get more user data from your website and app.",
    },
    {
      logo: "/images/experience.png",
      title: "Real -  Time Update",
      description:
        "With framer template,you can easily get more user data from your website and app.",
    },
  ];

  return (
    <main className="bg-black text-white  min-h-screen">
      <Header />
      {/* Toggle Switch */}
      <Hero />

      <section className="text-center bg-black py-5 px-16">
        <h2 className="text-lg font-bold mb-4 text-white">
          Our students placed in company
        </h2>
        <Morquee1 />
      </section>

      <section className="px-4">
        <div className="text-center mt-[100px]">
          <button
            className="border-2 border-solid  border-[#A5A5A5] px-6 py-4 rounded-full  text-white"

          >
            Internship Domain

          </button>
          <h1 className="text-white text-4xl font-bold mt-10">
            More About Internships
          </h1>
        </div>
        <Cards />

      </section>

      <section>
<<<<<<< HEAD
        <div
          className="max-w-6xl mx-auto bg-zinc-950 flex lg:flex-row sm:flex-col items-center rounded-[35px]  border-2 border-solid border-purple-800 shadow-lg p-10 relative mt-[100px] "
          onMouseMove={handleMouseMove}
          style={{
            background: `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(131, 87, 218, 0.4), transparent 80%)`,
            transition: "background 0.1s ease",
          }}
        >
          {/* Top Section */}
          <div className="mb-10">
            <h3 className="text-purple-400 text-2xl uppercase font-bold">
              Who are We
            </h3>
            <h1 className="text-white text-4xl font-bold mt-2">
              Empowering Coders, <br /> Enabling Dreams
            </h1>
            <p className="text-gray-300 mt-4">
              Unveil the essence of ByteUprise: a community-driven platform
              <br></br> dedicated to empowering coders of all levels. Discover
              who we are and how we’re shaping the future of coding education.
            </p>
            <button
              className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-5 text-xs py-2 mr-6  mt-10 hover:bg-[#8357DA] hover:text-white transition-all duration-300  bg-[#8357DA]"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              Lets Connect<span className="ml-2 text-xl">&rarr;</span>
              <i
                className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
              />
            </button>
=======
      <div
        className="max-w-7xl mx-auto bg-zinc-950 flex lg:flex-row sm:flex-col items-center rounded-xl border border-solid border-purple-800 shadow-lg p-10 relative mt-[100px]"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(131, 87, 218, 0.4), transparent 80%)`
            : "transparent",
          transition: "background 0.1s ease",
        }}
      >
        {/* Top Section */}
        <div className="mb-10">
          <h3 className="text-purple-400 text-2xl uppercase font-bold">
            Who are We
          </h3>
          <h1 className="text-white text-4xl font-bold mt-2">
            Empowering Coders, <br /> Enabling Dreams
          </h1>
          <p className="text-gray-300 mt-4">
            Unveil the essence of ByteUprise: a community-driven platform
            <br />
            dedicated to empowering coders of all levels. Discover who we are
            and how we’re shaping the future of coding education.
          </p>
          <button
            className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-white px-5 text-2xs py-2 mr-6 mt-10 hover:bg-[#8357DA] hover:text-white transition-all duration-300 bg-[#8357DA]"
          >
            Lets Connect<span className="ml-2 text-xl">&rarr;</span>
          </button>
        </div>

        {/* Features Section */}
        <div className="ml-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-start">
            <div className="w-12 h-12 border-white-500 text-black flex items-center justify-center rounded-full ml-2">
              <span className="text-2xl">🚀</span>
            </div>
            <div className="ml-4 mt-4">
              <h3 className="text-white font-semibold text-lg">
                Grow: Elevate Your Career
              </h3>
              <p className="text-gray-300 mt-2">
                Climb with ByteUprise Grow. Upskill through ByteUprise and
                achieve career success.
              </p>
            </div>
>>>>>>> 3d3c4cc0793a25f69cdf54f1f64ea9cbcdb983fc
          </div>

          {/* Features Section */}
          <div className=" ml-8">
            {/* Feature 1 */}
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 border-white-500 text-black flex items-center justify-center rounded-full ml-2">
                <span className="text-2xl">🚀</span>
              </div>
              <div className="ml-4 mt-4">
                <h3 className="text-white font-semibold text-lg">
                  Grow: Elevate Your Career
                </h3>
                <p className="text-gray-300 mt-2">
                  Climb with ByteUprise Grow. Upskill through ByteUprise and
                  achieve career success.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-start mt-8">
              <div className="w-12 h-12 text-black border-white-500 flex items-center justify-center rounded-full ml-2">
                <span className="text-2xl">📚</span>
              </div>
              <div className="ml-4 mt-4">
                <h3 className="text-white font-semibold text-lg">
                  Grow: Elevate Your Career
                </h3>
                <p className="text-gray-300 mt-2">
                  Climb with ByteUprise Grow. Upskill through ByteUprise and
                  achieve career success.
                </p>
              </div>
            </div>
          </div>
        </div>
<<<<<<< HEAD
      </section>

=======
      </div>
    </section>
     
>>>>>>> 3d3c4cc0793a25f69cdf54f1f64ea9cbcdb983fc
      <section>
        <div className="text-center mt-[100px]">
          <button
            className=" border-2 border-solid  border-[#A5A5A5] px-6 py-4 rounded-full  text-white "

          >
            Internships

          </button>
          <h1 className="text-white text-4xl font-bold mt-10">
            Internship Durations and Plans
          </h1>
        </div>
        <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
          {/* Tabs */}
          <div className="flex justify-center">
            <div className="bg-gray-900/50 p-2 md:rounded-full rounded-xl flex flex-col md:flex-row gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full transition-all ${activeTab === tab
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4  ">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 bg-gray-900/30 border shadow-lg hover:scale-105 transition-transform ${index === 1 ? "border-purple-500 shadow-lg hover:scale-105 transition-transform" : "border-gray-800 "
                  }`}
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">{plan.title}</h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>

                  <div className="py-4">
                    <span className="text-4xl font-bold text-white">
                      {plan.duration}
                    </span>
                    <span className="text-white-400 ml-2">Internship</span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-white font-medium">What's included</p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-white-400">
                          <span className="mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className={`w-full py-3 rounded-full font-medium  ${index === 1
                        ? "bg-purple-600 text-white hover:bg-purple-700"
                        : "border border-solid border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white"
                      }`}
                  >
                    Let's Connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* student testimonals */}
      <section className="p-16">
        <h1 className="text-white text-center  text-4xl font-bold pb-16">
          Students Testimonials
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div>
            <Image
              src={"/images/studentpart.png"}
              alt="student"
              width={940}
              height={550}
            ></Image>
          </div>
          <div className="flex flex-col gap-6">
            <div className=" flex flex-col justify-center md:justify-between border-2  border-[#A5A5A5] rounded-xl  px-4">
              <h1 className="text-white font-bold text-2xl p-2 md:p-8">
                I'm very flexible with time zone communications
              </h1>
              <Image
                src={"/images/studentpart1.png"}
                alt="student"
                width={250}
                height={400}
                className="mx-auto"
              ></Image>
            </div>
            <div className="flex flex-row border-2 border-solid border-[#A5A5A5] rounded-xl px-4">
              <div className=" flex flex-col justify-center">
                <p className="text-gray-300 py-4">
                  I constantly try to improve
                </p>
                <h1 className="text-white font-bold text-4xl">
                  My tech stack
                </h1>
              </div>
              <div className="flex flex-col  md:flex-row gap-2 ml-auto md:p-0">
                <div className="flex flex-col gap-6 m-8">
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    MongoDb
                  </span>
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    Express
                  </span>
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    React Js
                  </span>
                </div>
                <div className="flex flex-col gap-6 m-8">
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    web-3
                  </span>
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    Foundary
                  </span>
                  <span className="bg-gray-900 text-white text-center p-2 rounded-xl">
                    solidatary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <MarqueeScroll />

        {/* Tech Enthusiast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="grid grid-cols-1 gap-2">
            <div className="flex">
              <div className="relative p-4">
                <h1 className="bg-transparent text-white font-bold text-3xl border-2  border-[#A5A5A5] rounded-2xl p-8 mb-auto">
                  Tech enthusiast with a passion for development
                </h1>
                <Image src={'/images/Frame.png'} alt='frame' width={200} height={200} className=' relative top-[-50] ml-auto pr-8'></Image>
              </div>
            </div>
            <div className="border-2  border-[#A5A5A5] rounded-2xl p-6 md:p-16  bg-gradient-to-bl from-purple-900 via-red-700 to-blue">
              <h1 className="text-white font-bold text-3xl md:pb-16">
                Do you want to project together
              </h1>
              <button className="flex items-center justify-center w-[150px] md:w-[270px] gap-4 p-4 bg-gray-500 bg-opacity-20 rounded-2xl text-lg md:text-xl md:ml-16  hover:bg-[#8C52FF] hover:text-white">
                Copy my email
                <Image src={'/images/Copy.png'} alt="copy" width={20} height={20}></Image>
              </button>
            </div>
          </div>
          <div>
            <Image
              src={"/images/studentpart2.png"}
              alt="student"
              width={961}
              height={915}
            ></Image>
          </div>
        </div>
      </section>


      <div className="grid grid-cols-1 md:grid-cols-2 p-8 md:p-8">
        <GraduateScroll />
        <div className="md:px-8 flex flex-col gap-4">
          <p className="text-[#8C52FF] text-[22px] font-bold">Achievements</p>
          <h1 className="text-white text-5xl font-bold">
            CodeHelp graduates Powering Top Tech Gaints
          </h1>
          <p className="text-white text-white-300">
            At ByteUprise, we’re a dedicated team with a passion for innovation,
            providing expert solutions in [core areas/services, e.g., UX/UI
            design, software development]. We work closely with clients to bring
            their visions to life
          </p>
        </div>
      </div>

      {/* experience benifits */}
      <section className="p-8 md:p-16">
        <div className="flex flex-col items-center gap-6">
          <button className="border-2 border-solid w-[130px] border-[#A5A5A5] px-6 py-4 text-lg rounded-full  text-white ">
            Benifits
          </button>
          <h1 className="text-white text-4xl  font-bold mb-16">
            Experience the key benefits
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ExperienceBenifits.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8 p-4 md:p-8 border-2 rounded-2xl border-[#8C52FF]  bg-gradient-to-tl from-gray-700 via-black to-black transition-all duration-300 ease-in-out"
            >
              <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="realative z-10">
                <Image
                  src={item.logo}
                  alt="benifts"
                  width={60}
                  height={60}
                ></Image>
                <h1 className="text-white-400 text-[24px] font-bold mt-4">
                  {item.title}
                </h1>
                <p className="text-white-300 mt-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Faq />
      <ByteupriseNews />
      <SpecificQue />
      <Footer />
    </main>
  );
};
export default Internship;
