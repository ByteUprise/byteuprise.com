import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import { FaStar } from "react-icons/fa";

const cards = [
  {
    title: "Software Development",
    subtitle: "Desktop & Enterprise Apps",
    text: "“They Organized their work and internal managemnet was outstanding”",
    tags: ["C++", "C#", ".NET"],
    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
  {
    title: "Android Development",
    subtitle: "Mobile Apps",
    text: "“They Organized their work and internal managemnet was outstanding”",
    tags: ["Kotlin", "Java", "Android SDK"],

    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
  {
    title: "Machine Learning",
    subtitle: "AI & ML",
    text: "“They Organized their work and internal managemnet was outstanding”",
    tags: ["Python", "TensorFlow", "PyTorch"],
    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
  {
    title: "Data Science",
    subtitle: "Data Analytics & Visualization",
    text: "“They Organized their work and internal managemnet was outstanding”",
    duration: "4-6 months",
    tags: ["Python", "R", "SQL"],
    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
  {
    title: "UI /UX Design",
    subtitle: "User Internface & Experience",
    text: "“They Organized their work and internal managemnet was outstanding”",
    tags: ["Figma", "Adobe XD", "Sketch"],
    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
  {
    title: "Cyber Security",
    subtitle: "Security & Network",
    text: "“They Organized their work and internal managemnet was outstanding”",
    tags: ["Network Security", "Cryptography", "Ethical Hacking"],
    name: " jahan Melad",
    domain: "UI/UX intern",
    city: "New York city,New York",
  },
];

const Reviews = [
  {
    rewtext:
      "“Creative, innovative and strategic. We have great achivements made togather and looking to more”",
    rewname: "Henry Arthur",
    rewcity: "Head of Engineering, Mumbai",
  },
  {
    rewtext:
      "“Creative, innovative and strategic. We have great achivements made togather and looking to more”",
    rewname: "Henry Arthur",
    rewcity: "Head of Engineering, Mumbai",
  },
  {
    rewtext:
      "“Creative, innovative and strategic. We have great achivements made togather and looking to more”",
    rewname: "Henry Arthur",
    rewcity: "Head of Engineering, Mumbai",
  },
];

const Testimonals = () => {
  return (
    <main className="min-h-screen bg-black text-white w-full">
      <Header />
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-28 py-16 md:py-32">
        <div className="max-w-full md:max-w-3xl mb-12 md:mb-0 ">
          <h1 className="text-2xl md:text-2xl font-bold mb-4">
            Intern’s story
          </h1>
          <p className=" mb-10 text-md md:text-4xl">
            “Our growth no longer <br></br>necessitates the recruitment<br></br>{" "}
            and education of additional <br></br> design professionals”
          </p>
          <div className="flex flex-col md:flex-row gap-6">
            <ReadMoreButton />
            {/* <ViewCurriculumButton/> */}
          </div>
        </div>

        <div className="md:w-[500px] md:h-[500px] bg-[url('/reviewBackground.jpeg')] bg-cover bg-center rounded-2xl">
          <svg
            width="60"
            height="63"
            viewBox="0 0 80 83"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-[220px] mt-[210px]"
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
      <section>
        <h2 className="text-4xl font-bold mb-4 text-white text-center">
          What our intern&apos;s say
        </h2>
        <div className="min-h-screen flex flex-wrap w-full items-center gap-8 p-6 md:ml-[70px] mt-[100px] ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white border border-gray-600 text-white rounded-3xl p-6 w-[400px]  shadow-lg bg-gradient-to-br bg-[length:250%] hover:bg-[length:130%] from-white via-white to-gray-700 transition-all duration-300 ease-in-out  "
            >
              {/* Icon and Title */}
              <div className="flex items-center mb-4 ">
                <div className="bg-purple-500 p-3 w-[80px] h-[80px] rounded-full bg-[url('/reviewImage.jpg')] bg-cover bg-center"></div>
              </div>

              {/* Details */}
              <div className="mb-4 mt-[50px]">
                <p className="flex  text-2xl items-center text-center font-bold text-black">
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
      <section>
        <h2 className="text-4xl font-bold text-white text-center mt-[100px]">
          Reviews
        </h2>
<<<<<<< HEAD
        <div className="min-h-screen flex flex-wrap w-full items-center gap-8  p-4 md:ml-[90px]  ">
          {Reviews.map((card, index) => (
            <div
              key={index}
              className=" border border-gray-600 text-white rounded-xl p-6 w-[400px] shadow-lg bg-gradient-to-br bg-[length:150%] hover:bg-[length:110%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out   md:h-[400px] "
=======
        <div className=" flex flex-wrap w-full items-center gap-8  ml-[220px] mt-[80px] ">
          {Reviews.map((card, index) => (
            <div
              key={index}
              className=" border border-gray-600 text-white rounded-xl p-6 w-[400px] shadow-lg bg-gradient-to-br bg-[length:150%] hover:bg-[length:110%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out  h-[400px] "
>>>>>>> e1ff342de75c93abe109664502dc9ec5eff7573d
            >
              {/* Details */}
              <div className="mb-4 mt-[50px]">
                <p className="flex  text-2xl items-center text-center text-white">
                  {card.rewtext}
                </p>
              </div>

              <div className="mb-4  mt-[70px] ">
                <p className="flex items-center ml-[130px]">
                  <FaStar className="text-yellow-400 text-2xl" />
                  <FaStar className="text-yellow-400 text-2xl" />
                  <FaStar className="text-yellow-400 text-2xl" />
                  <FaStar className="text-yellow-400 text-2xl" />
                  <FaStar className="text-yellow-400 text-2xl" />
                </p>
                <p className="flex items-center ml-[120px] mt-[25px] text-xl">
                  <span className="material-icons text-white mr-2"> </span>
                  {card.rewname}
                </p>
                <p className="flex items-center font-bold ml-[50px] text-xl">
                  <span className="material-icons text-white  mr-2"></span>
                  {card.rewcity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-[100px]">
        <svg
          width="1135"
          height="6"
          viewBox="0 0 1135 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
<<<<<<< HEAD
          className="w-full px-2 md:px-0 mx-auto mt-0"
=======
          className="ml-[280px] mt-0"
>>>>>>> e1ff342de75c93abe109664502dc9ec5eff7573d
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
            <h1 className="text-white text-5xl md:text-7xl font-bold ml-2 md:ml-[400px] mt-[50px]">
              45+
            </h1>
            <p className=" ml-2 md:ml-[400px]">Happy Customer</p>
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
            <h1 className="text-white text-5xl md:text-7xl font-bold ml-2 ml-[40px] mt-[50px]">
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
