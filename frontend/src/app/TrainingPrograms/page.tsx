import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import GetStartedSection from "@/components/train/start";
import ViewCurriculumButton from "@/components/Buttons/ViewCurriculumbutton";
import LearnMoreButton from "@/components/Buttons/LearnMorebutton";
import Image from "next/image";

const Training = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-[20px] md:px-[105px] py-16 md:py-36">
        <div className="max-w-full md:max-w-3xl mb-12 md:mb-0">
          <h1 className="text-[40px] text-center md:text-left md:text-6xl font-bold mb-4">
            Master Tech Skills
            <br />
            <span className="text-[#8C52FF]">Transform Your Career</span>
          </h1>
          <p className="text-gray-300 mb-10 text-[24px] text-center md:text-left md:text-xl">
            Industry-leading training programs in Web Development, Data Science,
            AI, and Full Stack Development. Learn from experts and build
            real-world projects.
          </p>
          <div className="flex flex-col md:flex-row gap-6">
            <button className="dm-sans px-5 py-4 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white transition-all duration-300 m-2">
              Explore Programs
            </button>
            <ViewCurriculumButton />
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/images/desktop.gif"
            alt="Tech workspace"
            width={1024}
            height={400}
            className="rounded-lg w-full h-80 md:h-[400px] object-cover"
          />
        </div>
      </section>

      {/* Programs Section */}
      <section className="px-[20px] md:px-[105px] py-16 md:py-32 bg-black">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-purple-500 text-[16px] md:text-2xl mb-2">
            Our Programs
          </h2>
          <h3 className="text-white text-[32px] md:text-4xl font-bold">
            Choose Your Learning Path
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Web Development",
              description:
                "Master front-end and back-end technologies to build modern web applications.",
              duration: "24 weeks",
              image: "/images/image 15.png",
            },
            {
              title: "Data Science",
              description:
                "Learn to analyze data and build predictive models using cutting-edge tools.",
              duration: "20 weeks",
              image: "/images/image 15 (1).png",
            },
            {
              title: "Artificial Intelligence",
              description:
                "Explore machine learning, deep learning, and neural networks.",
              duration: "28 weeks",
              image: "/images/image 15 (2).png",
            },
            {
              title: "Full Stack Development",
              description:
                "Become proficient in both front-end and back-end development.",
              duration: "32 weeks",
              image: "/images/image 15 (3).png",
            },
          ].map((program, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-black to-black via-black hover:from-black hover:to-purple-700 hover:via-black transition-all duration-1000 rounded-b-2xl shadow-lg text-white flex flex-col  h-[440px] w-full max-w-full aspect-[16/9] bg-[length:150%_150%] hover:bg-[length:100%_100%] border border-gray-700"
            >
              <Image
                src={program.image}
                alt={program.title}
                width={400}
                height={192}
                className="w-full h-48 object-cover"
              />
              <div className="px-6 py-6">
                <h4 className="text-[20px]  font-bold mb-4 ">
                  {program.title}
                </h4>
                <p className="text-gray-400 text-[16px]  mb-4">
                  {program.description}
                </p>
                <div className="text-purple-500 flex items-center mb-4">
                  <span className="mr-2">⏱️</span> {program.duration}
                </div>
                <LearnMoreButton />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="px-[20px] md:px-[105px] py-20 md:py-40 bg-black">
        <div className="text-center mb-12 md:mb-24">
          <h2 className="text-purple-500 text-[16px] md:text-2xl md:text-4xl mb-6">
            Features
          </h2>
          <h3 className="text-white text-[32px] md:text-5xl font-bold">
            Why Choose Our Programs
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto">
          {[
            {
              image: "/images/c1.png", // Path to your image
              title: "Hands-on Projects",
              description:
                "Build real-world projects to apply your knowledge and build portfolio",
            },
            {
              image: "/images/Clip_path_group.png", // Path to your image
              title: "Expert Instructors",
              description:
                "Learn from industry professionals with years of experience",
            },
            {
              image: "/images/Clip_path_group1.png", // Path to your image
              title: "Industry-relevant Curriculum",
              description:
                "Updated content aligned with current industry demands",
            },
            {
              image: "/images/Clip_path_group2.png", // Path to your image
              title: "Career Support",
              description:
                "Get guidance for job preparation and placement assistance",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="border-[1.75px] border-gray-700 flex flex-col items-center justify-center px-4 py-4 md:px-[49.68px] md:py-[47.37px] md:w-[550px] md:h-[500px] bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
              style={{
                borderRadius: "28.88px",
                position: "relative",
              }}
            >
              <div className="relative z-10 bg-purple-600 p-6 rounded-lg w-16 h-16 md:w-24 md:h-24 flex items-center justify-center  ">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={64}
                  height={64}
                  className="w-8 h-8 md:w-16 md:h-16 rounded-lg"
                />
              </div>

              <h4 className="relative z-19 text-[20px] md:text-3xl font-bold text-white text-center  mt-6">
                {feature.title}
              </h4>
              <p className="relative z-10 text-white text-center text-[16px] md:text-2xl ">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* Get Started Section */}
      <GetStartedSection />

      {/* Call to Action */}
      <Footer />
    </div>
  );
};

export default Training;
