"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Search, UserSearch } from 'lucide-react';
import Footer from '@/components/footer';



interface Plan {
    title: string;
    description: string;
    duration: string;
    features: string[];
  }

  interface Benefit {
    icon: React.ReactNode;
    title: string;
    description: string;
  }

const benefits: Benefit[] = [
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "Real-Time Update",
      description: "With Framer template, you can easily get more user data from your website and app.",
    },
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "User Engagement",
      description: "Track and manage user engagement in real-time with our advanced tools.",
    },
    {
      icon: <UserSearch className="w-8 h-8 text-white" />,
      title: "Analytics Insights",
      description: "Gain valuable insights into your user base to enhance decision-making.",
    },
  ];
const Hero: React.FC = () => {
  const [hover, setHover] = useState(false);
  const [isInternship, setIsInternship] = useState(true);
  const [currentTech, setCurrentTech] = useState(0);
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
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

  const parallax = useCallback((e: MouseEvent) => {
    const buttons = Object.values(buttonRefs.current);
    buttons.forEach((button) => {
      if (button) {
        const x = (e.clientX / window.innerWidth) * 100 / 2;
        const y = (e.clientY / window.innerHeight) * 100 / 2;
        button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    });
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", parallax);
    return () => document.removeEventListener("mousemove", parallax);
  }, [parallax]);

  const internshipButtons = [
    { name: "Software Development", angle: 0 },
    { name: "Web Development", angle: 40 },
    { name: "Python", angle: 80 },
    { name: "Cyber Security", angle: 120 },
    { name: "UI/UX Designer", angle: 160 },
    { name: "Data Science", angle: 200 },
    { name: "Graphics Designer", angle: 240 },
    { name: "AI Developer", angle: 280 },
    { name: "Machine Learning", angle: 320 },
  ];

  const serviceButtons = [
    { name: "Web Design", angle: 0 },
    { name: "App Development", angle: 40 },
    { name: "Cloud Services", angle: 80 },
    { name: "Digital Marketing", angle: 120 },
    { name: "IT Consulting", angle: 160 },
    { name: "DevOps", angle: 200 },
    { name: "E-commerce", angle: 240 },
    { name: "Blockchain", angle: 280 },
    { name: "AI Solutions", angle: 320 },
  ];

  const calculatePosition = (angle: number, radius = 250) => ({
    left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
    top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
    transform: "translate(-50%, -50%)",
  });
  

  const [gradientPosition, setGradientPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Get mouse position relative to the div
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left; // x-coordinate within the div
    const y = e.clientY - rect.top; // y-coordinate within the div

    setGradientPosition({ x, y });
  };


  const cards = [
    {
      title: "Web Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/code.png", // Add image URL
      altText: "Web Development",
    },
    {
      title: "Software Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/software.jpg", // Add image URL
      altText: "Software Development",
    },
    {
      title: "Android Development",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/Android.png", // Add image URL
      altText: "Android Development",
    },
    {
      title: "Machine Learning",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/machine.jpg", // Add image URL
      altText: "Machine Learning",
    },
    {
      title: "Data Science",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/data.jpg", // Add image URL
      altText: "Data Science",
    },
    {
      title: "Java Programming",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/java.jpg", // Add image URL
      altText: "Java Programming",
    },
    {
      title: "Cyber Security",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/cyber.avif", // Add image URL
      altText: "Cyber Security",
    },
    {
      title: "Python Programming",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/python.jpg", // Add image URL
      altText: "Python Programming",
    },
    {
      title: "UI/UX Designing",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/UIUX.jpg", // Add image URL
      altText: "UI/UX Designing",
    },
    {
      title: "Artificial Intelligence",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in core areas/services, e.g., UX/UI design, software development. We work closely with clients to bring their visions to life, redefining standards in the industry. Join us as we shape a future where creativity meets excellence.",
      imageSrc: "/AI.jpg", // Add image URL
      altText: "Artificial Intelligence",
    },
  ];

 
 
  return (

    <main className="bg-black min-h-screen">
      {/* Toggle Switch */}
      <div className="flex justify-center pt-8">
        <div className="relative inline-flex bg-zinc-900 rounded-full p-1 shadow-lg">
          <button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 relative z-10 ${
              isInternship ? "text-white" : "text-gray-400"
            }`}
            onClick={() => setIsInternship(true)}
          >
            INTERNSHIPS
          </button>
          <button
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 relative z-10 ${
              !isInternship ? "text-white" : "text-gray-400"
            }`}
            onClick={() => setIsInternship(false)}
          >
            SERVICES
          </button>
          <div
            className="absolute inset-0 w-1/2 h-full bg-[#8357DA] rounded-full transition-transform duration-200"
            style={{ transform: `translateX(${isInternship ? "0%" : "100%"})` }}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column */}
          <section className="pt-10 lg:pt-0">
            <h1 className="uppercase text-4xl lg:text-5xl font-bold inter-800 text-white">
              CONNECTING YOU TO THE {" "}
              <span className="inter-100-italic text-white">WORLD</span>,<br />
              EXPLORE {" "}
              <span className="text-[#8357DA] transition-all duration-500">
                {technologies[currentTech]}
              </span>
            </h1>
            <p className="pt-8 inter-100 text-gray-400">
              Embark on a transformative journey with ByteUprise <br />
              Dreams evolve into skills, aspirations flourish into expertise. <br />
              Join us, where visionary paths converge into real-world mastery.
            </p>
            <div className="flex py-8">
              <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-[#8357DA] px-5 text-xs py-2 mr-6 hover:bg-[#8357DA] hover:text-white transition-all duration-300"
               onMouseEnter={() => setHover(true)}
               onMouseLeave={() => setHover(false)}
               >
                Read More
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
              <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-white"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                Contact Us
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center border-[1.5px] border-[#8357DA] rounded-s-3xl rounded-e-3xl w-[22rem] py-3">
              <section className="relative w-36 ms-3">
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud1.jpeg')] bg-cover bg-center absolute left-0 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud2.jpeg')] bg-cover bg-center absolute left-4 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud3.jpeg')] bg-cover bg-center absolute left-8 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud4.jpeg')] bg-cover bg-center absolute left-12 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud5.jpeg')] bg-cover bg-center absolute left-16 top-[-16px]"></div>
                <div className="rounded-full w-8 h-8 border-[1px] content-center bg-[url('/stud6.jpeg')] bg-cover bg-center absolute left-20 top-[-16px]"></div>
              </section>
              <section className="text-white">
                <h3>10,000+ Happy Students</h3>
              </section>
            </div>
          </section>

          {/* Right Column */}
          <section className="relative h-[600px] hidden lg:block">
            <button
              onClick={() => setIsInternship(!isInternship)}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl py-3 px-8 border-solid border-2 rounded-s-[30px] rounded-e-[30px] border-dashed text-white border-[#8357DA] hover:bg-[#8357DA] hover:text-white hover:border-solid transition-all duration-300 cursor-pointer z-10 ml-12 mt-8"
            >
              {isInternship ? "Internships" : "Services"}
            </button>

            {(isInternship ? internshipButtons : serviceButtons).map((button, index) => (
              <button
                key={index}
                ref={(ref) => (buttonRefs.current[button.name.toLowerCase()] = ref)}
                className="absolute transition ease-in-out duration-300 text-xs inter-100-bold border-solid px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl text-white border-gray-600 hover:bg-[#8357DA] hover:text-white hover:border-[#8357DA] hover:scale-125 hover:px-6"
                style={calculatePosition(button.angle)}
              >
                {button.name}
              </button>
            ))}
          </section>
        </div>
      </div>

      <section className="text-center bg-black py-5">
        <h2 className="text-lg font-bold mb-4 text-white">Our students placed in company</h2>

       
        <div className="overflow-hidden relative flex justify-center max-w-full  mt-14 ml-[100px]">
          <div className="flex animate-marquee gap-10 items-center">
            <div className="flex items-center">
              <Image src={"/google.jpeg"} alt="Google" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Google</span>
            </div>
            <div className="flex items-center">
              <Image src={"/ipsum1.jpeg"} alt="Logoipsum" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Logoipsum</span>
            </div>
            <div className="flex items-center">
              <Image src={"/twitter.jpeg"} alt="Twitter" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Twitter</span>
            </div>
            <div className="flex items-center">
              <Image src={"/ipsum.jpeg"} alt="Logoipsum" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Logoipsum</span>
            </div>
            <div className="flex items-center">
              <Image src={"/google.jpeg"} alt="Google" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Google</span>
            </div>
            <div className="flex items-center">
              <Image src={"/twitter.jpeg"} alt="Twitter" width={34} height={34} className="w-8 h-8" />
              <span className="text-white text-2xl ml-2">Twitter</span>
            </div>
          </div>
        </div>
      </section>
      
      <section>
      <div className="text-center mt-[100px]">
      <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-white"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
               Internship Domain
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
        <h1 className="text-white text-4xl font-bold mt-10">More About Internships</h1>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto mt-12 overflow-x-scroll scrollbar-hide">
      <div className="flex space-x-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[350px] flex flex-row lg:w-[1000px] lg:h-[350px] rounded-xl mx-auto overflow-hidden bg-zinc-950 shadow-lg border border-purple-700 relative"
          >
            {/* Left Content */}
            <div className="p-8 text-left w-[960px]">
              <h2 className="text-purple-400 text-2xl font-semibold">{card.title}</h2>
              <p className="text-gray-300 mt-4">{card.description}</p>
              <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-[#8357DA] px-5 text-xs py-2 mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300">
                Apply Now <span className="ml-2 text-xl">&rarr;</span>
              </button>
            </div>

            {/* Right Image */}
            <div className="relative">
              <Image
                src={card.imageSrc}
                alt={card.altText}
                className=" h-[300px] w-[500px] mt-6 mr-8  object-cover"
                width={800}
                height={700}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
      </section>

      <section>
      <div className="max-w-6xl mx-auto bg-zinc-950 flex flex-row items-center rounded-xl  border border-solid border-purple-800 shadow-lg p-10 relative mt-[100px] " onMouseMove={handleMouseMove}
      style={{
        background: `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(131, 87, 218, 0.4), transparent 80%)`,
        transition: "background 0.1s ease",
      }}>
        {/* Top Section */}
        <div className="mb-10">
          <h3 className="text-purple-400 text-sm uppercase tracking-wide">Who are We</h3>
          <h1 className="text-white text-4xl font-bold mt-2">
            Empowering Coders, <br /> Enabling Dreams
          </h1>
          <p className="text-gray-300 mt-4">
            Unveil the essence of ByteUprise: a community-driven platform<br></br> dedicated to empowering
            coders of all levels. Discover who we are and how we’re shaping the future of coding
            education.
          </p>
          <button className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-white px-5 text-xs py-2 mr-6  mt-10 hover:bg-[#8357DA] hover:text-white transition-all duration-300  bg-[#8357DA]"
               onMouseEnter={() => setHover(true)}
               onMouseLeave={() => setHover(false)}
               >
               Lets Connect<span className="ml-2 text-xl">&rarr;</span>
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
        </div>

        {/* Features Section */}
        <div className=" ml-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-start">
            <div className="w-12 h-12 bg-green-500 text-black flex items-center justify-center rounded-full ml-2">
              <span className="text-xl">🚀</span>
            </div>
            <div className="ml-4 mt-4">
              <h3 className="text-white font-semibold text-lg">Grow: Elevate Your Career</h3>
              <p className="text-gray-300 mt-2">
                Climb with ByteUprise Grow. Upskill through ByteUprise and achieve career success.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-start mt-8">
            <div className="w-12 h-12 bg-orange-500 text-black flex items-center justify-center rounded-full ml-2">
              <span className="text-xl">📚</span>
            </div>
            <div className="ml-4 mt-4">
              <h3 className="text-white font-semibold text-lg">Grow: Elevate Your Career</h3>
              <p className="text-gray-300 mt-2">
                Climb with ByteUprise Grow. Upskill through ByteUprise and achieve career success.
              </p>
            </div>
          </div>
        </div>
      </div>
      </section>

      <section>
      <div className="text-center mt-[100px]">
      <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-white"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
               Internships
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
        <h1 className="text-white text-4xl font-bold mt-10">Internship Durations and Plans</h1>
      </div>
      <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
        {/* Tabs */}
        <div className="flex justify-center">
          <div className="bg-gray-900/50 p-2 rounded-full flex gap-2">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 bg-gray-900/30 border ${
                index === 1 ? "border-purple-500" : "border-gray-800"
              }`}
            >
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">{plan.title}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>

                <div className="py-4">
                  <span className="text-4xl font-bold text-white">
                    {plan.duration}
                  </span>
                  <span className="text-gray-400 ml-2">Internship</span>
                </div>

                <div className="space-y-2">
                  <p className="text-white font-medium">What's included</p>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-400">
                        <span className="mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3 rounded-full font-medium  ${
                    index === 1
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

      <section>
      <div className="max-w-6xl mx-auto space-y-12 mt-[100px]">
        {/* Section Header */}
        <div className="text-center space-y-2">
        <button
                className="transition-all ease-in-out duration-300 border-solid border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:px-6 hover:bg-[#8357DA] hover:text-white group text-white"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
               Benefits
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover ? "translate-x-0 inline-block" : "-translate-x-2 hidden"
                  }`}
                />
              </button>
          <h2 className="text-4xl font-bold text-white mt-10">
            Experience the Key Benefits
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-2xl p-6 bg-gradient-to-br from-gray-900/50 to-purple-900/30 backdrop-blur-xl border border-gray-800"
            >
              <div className="space-y-4">
                {/* Icon */}
                {benefit.icon}
                {/* Title */}
                <h3 className="text-xl font-medium text-white">
                  {benefit.title}
                </h3>
                {/* Description */}
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </section>
      <Footer/>
    </main>
  );
};

export default Hero;
