import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
const cards = [
  {
    title: "Software Development",
    subtitle: "Desktop & Enterprise Apps",
    text: "Their web development expertise delivered a fast, responsive, and stunning website beyond our expectations.",          
    tags: ["C++", "C#", ".NET"],
    name: " Aarav Sharma",
    domain: "UI/UX intern at ByteUprise",
    city: "Nagpur",
    image: "/reviewImage1.png", // ✔ Corrected path and extension
  },
  {
    title: "Android Development",
    subtitle: "Mobile Apps",
    text: "Their Android guidance improved my skills in building smooth, user-friendly apps..",
    tags: ["Kotlin", "Java", "Android SDK"],

    name: " Rohan Gupta",
    domain: "Android Development Intern at ByteUprise",
    city: "Pune",
    image: "/reviewImage2.png",
  },
  {
    title: "Machine Learning",
    subtitle: "AI & ML",
    text: "Their AI/ML mentorship enhanced my skills in model development, algorithm optimization, and practical applications.",
    tags: ["Python", "TensorFlow", "PyTorch"],
    name: " Priya Patel",
    domain: "AI & ML intern at ByteUprise",
    city: "Mumbai",
    image: "/reviewImage3.png",
  },
  {
    title: "Data Science",
    subtitle: "Data Analytics & Visualization",
    text: "“Their mentorship provided hands-on experience in data analysis, ML, and predictive modeling.”",
    duration: "4-6 months",
    tags: ["Python", "R", "SQL"],
    name: " Ananya Desai",
    domain: "Data Science intern at ByteUprise",
    city: "Banglore ",
    image: "/reviewImage4.png",
  },
  {
    title: "Java Programming",
    subtitle: "User Internface & Experience",
    text: "“Their program provided hands-on Java experience in scalable apps, efficient coding, and industry best practices.",
    tags: ["Figma", "Adobe XD", "Sketch"],
    name: " Karan Mehta",
    domain: "Java intern at ByteUprise",
    city: "Gujrat",
    image: "/reviewImage5.png",
  },
  {
    title: "Cyber Security",
    subtitle: "Security & Network",
    text: "The internship provided experience in vulnerability detection, security protocols, and cyber threat protection",
    tags: ["Network Security", "Cryptography", "Ethical Hacking"],
    name: " Neha Reddy",
    domain: "Cyber Security intern at ByteUprise",
    city: "Nashik",
    image: "/reviewImage6.png",
  },
];

const Reviews = [
  {
    rewtext:
      "Exceptional service and innovative solutions. The team exceeded our expectations, delivering outstanding results with precision and creativity",
    rewname: "Rahul Verma",
    rewcity: " Mumbai",
    image: "public/reviewImage9.JFIF" 
  },
  {
    rewtext:
      "Outstanding experience! The team’s expertise and dedication helped us achieve remarkable results. Highly professional and innovative",
    rewname: "Yash Thakur",
    rewcity: " Pune",
  },
  {
    rewtext:
      "A truly transformative experience! Their innovative approach and attention to detail made a significant impact on our success.",
    rewname: "Kavya Nair",
    rewcity: " Nagpur",
  },
];

const Testimonals = () => {
  return (
    <main className="min-h-screen bg-black text-white w-full overflow-x-hidden">
      <Header />
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px] py-16 md:py-32">
        <div className="max-w-full md:max-w-3xl mb-12 md:mb-0 ">
          <h1 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold mb-4">
          The story of the intern
          </h1>
          <p className=" mb-10 text-[24px] text-center md:text-left md:text-2xl">
        
          The hiring and training of new design professionals <br />is no longer necessary for our expansion.
          </p>
          <div className="flex flex-col md:flex-row gap-6">
            <Link href='/letsConnect'>
            <ReadMoreButton />
            </Link>
            {/* <ViewCurriculumButton/> */}
          </div>
        </div>

                <div className="md:w-[500px] md:h-[500px] rounded-2xl overflow-hidden relative">
                  <video
                    src="/videoplayback (3).mp4"
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover"
                    />
                    <svg
                      width="60"
                      height="63"
                      viewBox="0 0 80 83"
                      fill="none"
                      
                      className="absolute ml-[220px] mt-[210px] sm:mr-[50px]"
                    >
                      <ellipse
                        cx="40"
                        cy="41.5"
                        rx="40"
                        ry="41.5"
                        fill="black"
                        className="hover:fill-white"
                      />
                      
                    <path
                      d="M54.0666 40.9998L33.1244 53.2239L33.0092 28.9755L54.0666 40.9998Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </div>

      </section>

      {/* Programs Section */}
      <section className="px-[20px] md:px-[105px]">
        <h2 className="md:text-4xl text-[32px] font-bold mb-4 text-white text-center">
          What our intern&apos;s say
        </h2>
        <div className=" grid grid-cols-1 md:grid-cols-3 w-full items-center gap-8 py-6 mt-[100px]  ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white border border-gray-600 text-white rounded-3xl p-6   shadow-lg bg-gradient-to-br bg-[length:250%] hover:bg-[length:130%] from-white via-white to-gray-700 transition-all duration-300 ease-in-out  "
            >{/* Profile Image and Name */}
            <div className="flex items-center mb-4">
              <div className="w-[80px] h-[80px] rounded-full overflow-hidden border-2 border-gray-300">
                <Image
                  src={card.image}
                  alt={card.name}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

              {/* Details */}
              <div className="mb-4 md:mt-[50px]">
                <p className="flex  md:text-2xl sm:text-xl items-center text-center font-bold text-black">
                  {card.text}
                </p>
              </div>

              <div className="mb-4 ml-[20px] mt-[50px] border-l-2 border-gray-400">
                <p className="flex items-center text-black ml-[10px]">
                  <span className="material-icons text-white mr-2"></span>
                  {card.name}
                </p>
                <p className="flex items-center text-gray-600 ml-[10px] mt-[20px]">
                  <span className="material-icons text-white mr-2"> </span>
                  {card.domain}
                </p>
                <p className="flex items-center text-gray-600 ml-[10px]">
                  <span className="material-icons text-white mr-2"></span>
                  {card.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-[20px] md:px-[105px]">
        <h2 className="md:text-4xl text-[32px] font-bold text-white text-center mt-[100px]">
          Reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 w-full items-center gap-8  py-4  mt-[100px] ">
          {Reviews.map((card, index) => (
            <div
              key={index}
              className="border border-gray-600 text-white rounded-xl p-6  shadow-lg bg-gradient-to-br bg-[length:150%] hover:bg-[length:110%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out    lg:h-auto md:h-auto"
            >
              {/* Details */}
              <div className="mb-4 mt-[50px]">
                <p className="flex  md:text-2xl sm:text-xl items-center text-center text-white">
                  {card.rewtext}
                </p>
              </div>

              <div className="mb-4 mt-[70px]  ">
              <p className="flex items-center justify-center">
                  {[...Array(index === Reviews.length - 1 ? 4 : 5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-2xl" />
                  ))}
                </p>
                <p className="flex justify-center items-center mt-[25px] md:text-xl sm:text-xs">
                  <span className="material-icons text-white mr-2"> </span>
                  {card.rewname}
                </p>
                <p className="flex justify-center font-bold text-center  md:text-xl sm:text-xs">
                  <span className="material-icons text-white  mr-2"></span>
                  {card.rewcity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-[100px] px-[20px] md:px-[105px]">
        <svg
          width="1135"
          height="6"
          viewBox="0 0 1135 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full px-2 md:px-0 mx-auto mt-0"
        >
          <line
            x1="-0.00396474"
            y1="4.50001"
            x2="1135"
            y2="1.50001"
            stroke="#A2A2A2"
            strokeWidth="3"
          />
        </svg>

        <div className="flex flex-row">
          <div>
            <h1 className="text-white text-5xl md:text-7xl font-bold ml-2 md:ml-[250px] mt-[50px]">
              45+
            </h1>
            <p className=" ml-2 md:ml-[250px]">Happy Customer</p>
          </div>
          <svg
            width="3"
            height="167"
            viewBox="0 0 3 167"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="md:ml-[80px] mt-[40px]"
          >
            <line x1="1.5" x2="1.5" y2="167" stroke="#A1A1A1" strokeWidth="3" />
          </svg>

          <div>
            <h1 className="text-white text-5xl md:text-7xl font-bold  ml-[40px] mt-[50px]">
              5k+
            </h1>
            <p className=" ml-2 md:ml-[40px]">Hours spent on craft</p>
          </div>
          <svg
            width="3"
            height="167"
            viewBox="0 0 3 167"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2 md:ml-[80px] mt-[40px]"
          >
            <line x1="1.5" x2="1.5" y2="167" stroke="#A1A1A1" strokeWidth="3" />
          </svg>

          <div>
            <h1 className="text-white text-5xl md:text-7xl font-bold ml-2 md:ml-[40px] mt-[50px]">
              4.8
            </h1>
            <p className="ml-2 md:ml-[40px]">Review rate</p>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      <Footer />
    </main>
  );
};

export default Testimonals;
