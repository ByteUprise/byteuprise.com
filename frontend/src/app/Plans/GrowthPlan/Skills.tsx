// Import useState here.
import { FaCheck } from "react-icons/fa6";
import Image from "next/image";

export default function Skills() {

  return (
    <div className="bg-black text-white pb-5 px-[20px] md:px-[105px]">
      <div
        className="min-h-[550px] overflow-hidden"
      >
        <h1 className="text-center pt-4 font-bold lg:text-[60px] md:text-[50px] text-[32px] ">
          Skills Development
        </h1>
        <p className="text-center text-[16px] pt-4 pb-4">
        Master cutting-edge technologies and tools essential for modern software development. Gain hands-on experience with industry-standard frameworks and best practices. Build a strong technical foundation to stay ahead.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {/* 1st div */}
          <div className="sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/img-2.png"
                alt="coding-symbol"
                height={100}
                width={90}
              />
            </div>

            <div>
              <h1 className="font-bold mt-5 text-[20px] text-center">
               Technical Skills
              </h1>
              <p className="text-[16px] pt-4 pb-4 text-center ">
              Gain expertise in essential technologies and tools for modern development. Build a solid foundation in programming, frameworks, and industry best practices.
              </p>

              <div className="flex justify-center">
                <div className="gap-[1rem]">
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>Full-Stack Development</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>Cloud & DevOps</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>Software Engineering Principles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2nd Div */}
          <div className=" sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/E13.png"
                alt="coding-symbol"
                height={100}
                width={90}
              />
            </div>

            <h1 className="font-bold mt-5 text-[20px] text-center">
            Practical Project Application
            </h1>
            <p className="text-[16px] pt-4 pb-4 text-center">
            Apply your skills to real-world projects, enhancing hands-on experience and problem-solving capabilities. Work on industry-relevant tasks to solidify your expertise.
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Live Project Experience</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Agile Development Approach</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Real-World Problem Solving</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3rd Div */}
          <div className=" sm:mt-[2rem]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/E14.png"
                alt="coding-symbol"
                height={100}
                width={90}
              />
            </div>

            <h1 className=" mt-5 text-[20px] text-center font-bold">
            Industry Readiness
            </h1>
            <p className="text-[16px] pt-4 pb-4 text-center">
            Prepare for professional success with key workplace skills. Develop technical proficiency, collaboration, and adaptability for a seamless transition into the industry.
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Technical & Soft Skills Training</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Resume & Interview Preparation</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Career Growth Strategies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
