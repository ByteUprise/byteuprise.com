"use client";
import MarqueeScroll from "@/components/morquee";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Search, UserSearch } from "lucide-react";
import Footer from "@/components/footer";
import Morquee1 from "@/components/morquee1";

interface Plan {
  title: string;
  description: string;
  duration: string;
  features: string[];
}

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
        const x = ((e.clientX / window.innerWidth) * 100) / 2;
        const y = ((e.clientY / window.innerHeight) * 100) / 2;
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

  const handleMouseMove = (e: { target: { getBoundingClientRect: () => any; }; clientX: number; clientY: number; }) => {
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
  const frequentfaqs = [
    {
      question: "What is ByteUprise?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "What is the duration of Internship?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "What is the criteria for selection?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "When does the internships starts?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "Is the internship Offline or Online?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "Is there any fees for the internship?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
  ];
  const news = [
    {
      image: "/images/news.png",
      date: "26th December, 2024",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
    },
    {
      image: "/images/news.png",
      date: "26th December, 2024",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
    },
    {
      image: "/images/news.png",
      date: "26th December, 2024",
      description:
        "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
    },
  ];
  const specificfaqs = [
    {
      faq: "Send us your inquiries",
      ans: (
        <div className="text-white">
          <p className="text-white text-xl pb-8">
            Thank you for your interest in Accenture's services. Please provide
            the following information about your business needs to help us serve
            you better. This information will enable us to route your request to
            the appropriate person. You should receive a response within one to
            two business days.
          </p>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-white text-2xl" htmlFor="fname">
                {" "}
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="lname">
                {" "}
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
          </div>
        </div>
      ),
    },
    {
      faq: "Explore Internship Domains",
      ans: (
        <div className="pr-20">
          <h1 className="text-white font-bold text-[30px]">
            want to look at current job listings
          </h1>
          <Link href="" className="">
            <span className="text-blue font-u">
              SEARCH JOB AND SUBMIT YOUR RESUME
            </span>
          </Link>
          <p className="text-white text-xl">
            Accenture seeks a diverse range of proffesnols to delivar
            specialized capabulities and solutions to clients across all
            industries.
          </p>
          <h1 className="text-white font-bold text-[30px]">Send us an Email</h1>
          <p className="text-white">
            Please complete all fields below so that we are respond to enqery
          </p>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-white text-2xl" htmlFor="fname">
                {" "}
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="lname">
                {" "}
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
          </div>
        </div>
      ),
    },
    {
      faq: "For Job Seekers",
      ans: (
        <div className="pr-20">
          <h1 className="text-white font-bold text-[30px]">
            want to look at current job listings
          </h1>
          <Link href="" className="">
            <span className="text-blue font-u">
              SEARCH JOB AND SUBMIT YOUR RESUME
            </span>
          </Link>
          <p className="text-white text-xl">
            Accenture seeks a diverse range of proffesnols to delivar
            specialized capabulities and solutions to clients across all
            industries.
          </p>
          <h1 className="text-white font-bold text-[30px]">Send us an Email</h1>
          <p className="text-white">
            Please complete all fields below so that we are respond to enqery
          </p>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-white text-2xl" htmlFor="fname">
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="lname">
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-2xl" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
          </div>
        </div>
      ),
    },
    {
      faq: "News and Media Updates",
      ans: (
        <div>
          <h1 className="text-white font-bold text-[50px] pb-6 border-b-2 border-solid border-white">
            Media Contacts
          </h1>
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="">
              <h2 className="text-white font-bold text-[30px] p-6">
                ByteUprise corporate communications and media relations
              </h2>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="border-2 border-white p-4 rounded-xl">
                  <h1 className="text-white text-xl font-bold">Pratik Dahat</h1>
                  <p className="text-white text-xl">pratikdahat01@gmail.com</p>
                </div>
                <div className="border-2 border-white p-4 rounded-xl">
                  <h1 className="text-white text-xl font-bold">Pratik Dahat</h1>
                  <p className="text-white text-xl">pratikdahat01@gmail.com</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-white font-bold text-[30px]">New Queries</h2>
              <div className="border-2 border-white p-4 rounded-xl">
                <h1 className="text-white text-xl font-bold">Pratik Dahat</h1>
                <p className="text-white text-xl">pratikdahat01@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  const scrollContainerRef = useRef(null);
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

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
              CONNECTING YOU TO THE{" "}
              <span className="inter-100-italic text-white">WORLD</span>,<br />
              EXPLORE{" "}
              <span className="text-[#8357DA] transition-all duration-500">
                {technologies[currentTech]}
              </span>
            </h1>
            <p className="pt-8 inter-100 text-gray-400">
              Embark on a transformative journey with ByteUprise <br />
              Dreams evolve into skills, aspirations flourish into expertise.{" "}
              <br />
              Join us, where visionary paths converge into real-world mastery.
            </p>
            <div className="flex py-8">
              <button
                className="border-[1.5px] border-[#8357DA] border-solid rounded-2xl text-[#8357DA] px-5 text-xs py-2 mr-6 hover:bg-[#8357DA] hover:text-white transition-all duration-300"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                Read More
                <i
                  className={`bi bi-arrow-right ml-1 transition-all ease-in-out duration-300 transform ${
                    hover
                      ? "translate-x-0 inline-block"
                      : "-translate-x-2 hidden"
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
                    hover
                      ? "translate-x-0 inline-block"
                      : "-translate-x-2 hidden"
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

            {(isInternship ? internshipButtons : serviceButtons).map(
              (button, index) => (
                <button
                  key={index}
                  ref={(ref) =>
                    (buttonRefs.current[button.name.toLowerCase()] = ref)
                  }
                  className="absolute transition ease-in-out duration-300 text-xs inter-100-bold border-solid px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl text-white border-gray-600 hover:bg-[#8357DA] hover:text-white hover:border-[#8357DA] hover:scale-125 hover:px-6"
                  style={calculatePosition(button.angle)}
                >
                  {button.name}
                </button>
              )
            )}
          </section>
        </div>
      </div>

      <section className="text-center bg-black py-5 px-16">
        <h2 className="text-lg font-bold mb-4 text-white">
          Our students placed in company
        </h2>
        <Morquee1 />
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
          <h1 className="text-white text-4xl font-bold mt-10">
            More About Internships
          </h1>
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
                  <h2 className="text-purple-400 text-2xl font-semibold">
                    {card.title}
                  </h2>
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
        <div
          className="max-w-6xl mx-auto bg-zinc-950 flex flex-row items-center rounded-xl  border border-solid border-purple-800 shadow-lg p-10 relative mt-[100px] "
          onMouseMove={handleMouseMove}
          style={{
            background: `radial-gradient(circle at ${gradientPosition.x}px ${gradientPosition.y}px, rgba(131, 87, 218, 0.4), transparent 80%)`,
            transition: "background 0.1s ease",
          }}
        >
          {/* Top Section */}
          <div className="mb-10">
            <h3 className="text-purple-400 text-sm uppercase tracking-wide">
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
              <div className="w-12 h-12 bg-orange-500 text-black flex items-center justify-center rounded-full ml-2">
                <span className="text-xl">📚</span>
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
          <h1 className="text-white text-4xl font-bold mt-10">
            Internship Durations and Plans
          </h1>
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

      {/* student testimonals */}
      <section className="p-16">
        <h1 className="text-white text-center  text-5xl font-bold pb-16">
          Students Testimonials
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div>
            <Image
              src={"/images/studentpart.png"}
              alt="student"
              width={960}
              height={573}
            ></Image>
          </div>
          <div className="flex flex-col gap-4">
            <div className=" flex flex-col justify-between border-2  border-[#A5A5A5] rounded-xl my-auto px-4">
              <h1 className="text-white font-bold text-[28px] p-8">
                I'm very flexible with time zone communications
              </h1>
              <Image
                src={"/images/studentpart1.png"}
                alt="student"
                width={250}
                height={394}
                className="mx-auto"
              ></Image>
            </div>
            <div className="flex flex-row border-2 border-solid border-[#A5A5A5] rounded-xl px-4">
              <div className="">
                <p className="text-gray-300 py-4">
                  I constantly try to improve
                </p>
                <h1 className="text-white font-bold text-[32px]">
                  My tech stack
                </h1>
              </div>
              <div className="flex flex-row gap-2 ml-auto">
                <div className="flex flex-col gap-2">
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    MongoDb
                  </span>
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    Express
                  </span>
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    React Js
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    web-3
                  </span>
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    Foundary
                  </span>
                  <span className="bg-gray-700 text-white p-2 rounded-xl">
                    solidatary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <MarqueeScroll />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="grid grid-cols-1 gap-2">
            <div className="flex">
              <div className="relative p-4">
                <h1 className="bg-transparent text-white font-bold text-3xl border-2  border-[#A5A5A5] rounded-2xl p-8 mb-auto">
                  Tech enthusiast with a passion for development
                </h1>
                <div className="relative flex flex-col  gap-2 bg-gray-500 bg-opacity-30 rounded-2xl w-[200px] h-[150px] top-[-70] ml-auto  p-8">
                  <div className="bg-gray-700 bg-opacity-50 rounded-2xl w-30 h-10"></div>
                  <div className="bg-gray-700 bg-opacity-50 rounded-2xl w-30 h-10"></div>
                </div>
              </div>
            </div>
            <div className="border-2  border-[#A5A5A5] rounded-2xl p-16  bg-gradient-to-bl from-indigo-900 via-red-900 to-indigo-900">
              <h1 className="text-white font-bold text-3xl pb-16">
                Do you want to project together
              </h1>
              <button className=" flex items-center justify-center gap-2 p-4 bg-gray-500 bg-opacity-20 rounded-2xl text-xl ml-16 hover:bg-[#8C52FF] hover:text-white">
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
      <div className="grid grid-cols-1 md:grid-cols-2 p-16">
        <div className="pb-64 lg:pb-0 relative overflow-hidden w-full">
          <div className=" flex flex-row absolute animate-scroll-infinite">
            <Image
              src={"/images/graduates.png"}
              alt="graduate"
              width={1400}
              height={690}
            ></Image>
            <Image
              src={"/images/graduates.png"}
              alt="graduate"
              width={1400}
              height={690}
            ></Image>
          </div>
        </div>
        <div className="px-8 flex flex-col gap-4">
          <p className="text-[#8C52FF] text-[22px] font-bold">Achievements</p>
          <h1 className="text-white text-5xl font-bold">
            CodeHelp graduates Powering Top Tech Gaints
          </h1>
          <p className="text-white text-[22px]">
            At ByteUprise, we’re a dedicated team with a passion for innovation,
            providing expert solutions in [core areas/services, e.g., UX/UI
            design, software development]. We work closely with clients to bring
            their visions to life
          </p>
        </div>
      </div>

      {/* experience benifits */}
      <section className="p-16">
        <div className="flex flex-col items-center gap-6">
          <button className="border-2 border-solid  border-[#A5A5A5] px-6 py-4 text-lg rounded-full  text-white ">
            Benifits
          </button>
          <h1 className="text-white text-5xl  font-bold mb-16">
            Experience the key benefits
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ExperienceBenifits.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8 p-8 border-2 rounded-2xl border-[#8C52FF]  bg-gradient-to-tl from-gray-700 via-black to-black transition-all duration-300 ease-in-out"
            >
              <div className="absolute border-2 rounded-2xl border-[#8C52FF] inset-0 bg-gradient-to-tl from-[#8C52FF] via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="realative z-10">
                <img
                  src={item.logo}
                  alt="benifts"
                  className="w-[60px] h-[60px]"
                />
                <h1 className="text-[25px] text-white font-bold">
                  {item.title}
                </h1>
                <p className="text-[25px] text-white">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* frequent questions */}

     <section className="px-16 py-20">
        <p className="text-white  text-center text-[40px]">
          Any Questions? Answered.
        </p>
        <h1 className="text-white text-center text-5xl  font-bold mb-16">
          Frequently asked questions
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <Image
              src={"/images/faq.png"}
              alt="faq"
              width={550}
              height={520}
            ></Image>
          </div>
          <div>
            {frequentfaqs.map((item, index) => (
              <div key={index} className="mb-6">
                <details className="group border-2 border-[#8C52FF] rounded-xl bg-black px-4">
                  <summary className="flex justify-between items-center w-full p-4  cursor-pointer list-none bg-black">
                    <span className="text-white font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                      {item.question}
                    </span>
                    <svg
                      width="24"
                      height="14"
                      viewBox="0 0 24 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z"
                        fill="white"
                      />
                    </svg>
                  </summary>
                  <div className="bg-black border-t-2 border-[#8C52FF] p-4">
                    <p className="text-white text-xl mb-6">{item.ans}</p>
                    <button className="bg-[#8C52FF] text-white text-xl font-bold p-4 rounded-full">
                      Learn More
                    </button>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*byteuprise news */}

      <section className="px-16 py-20">
        <h1 className="text-white text-center text-5xl  font-bold mb-16">
          ByteUprise news
        </h1>
        <div className="relative">
          <div
            className="flex gap-6 overflow-x-auto scrollbar-hide"
            ref={scrollContainerRef}
          >
            {news.map((item, index) => (
              <div
                key={index}
                className="flex flex-shrink-0 w-[1350px] h-[300px] gap-6 border-2 border-[#8C52FF] p-8 rounded-xl  mb-4"
              >
                <Image
                  src={item.image}
                  alt="news"
                  width={425}
                  height={178}
                ></Image>
                <div>
                  <p className="text-white text-right text-[20px] font-boldt mb-4">
                    {item.date}
                  </p>
                  <p className="text-white text-[30px] font-boldt">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex">
            <div className="ml-auto flex gap-6">
              <button
                className="bg-gray-700 p-4 text-xl text-white"
                onClick={scrollLeft}
              >
                &lt;
              </button>
              <button
                className="bg-gray-700 p-4 text-xl text-white"
                onClick={scrollRight}
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </section>
      {/*specific questions */}
      <section className="px-16 py-20">
        <h1 className="text-white text-center text-5xl  font-bold mb-16">
          For specific questions, get in touch below
        </h1>
        {specificfaqs.map((item, index) => (
          <div key={index} className="mb-6">
            <details className="group border-2 border-[#8C52FF] bg-black">
              <summary className="flex justify-between items-center w-full p-6 cursor-pointer list-none bg-gray">
                <span className="text-white font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                  {item.faq}
                </span>
                <svg
                  width="24"
                  height="14"
                  viewBox="0 0 24 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z"
                    fill="white"
                  />
                </svg>
              </summary>
              <div className="p-4 bg-black border-t border-blue-500">
                {item.ans}
              </div>
            </details>
          </div>
        ))}
      </section>
      <Footer />
    </main>
  );
};

export default Hero;
