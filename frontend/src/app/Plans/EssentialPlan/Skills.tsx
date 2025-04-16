// Import useState here.
import { FaCheck } from "react-icons/fa6";
import Image from "next/image";

export default function Skills() {

  return (
    <div className="bg-black text-white pb-5 px-[20px] md:px-[105px]">
      <div
        className="min-h-[550px] overflow-hidden"
      >
        <h1 className="text-center pt-4 lg:font-semibold font-bold ] lg:text-[60px] md:text-[50px] text-[32px]
">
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
              <h1 className="font-medium mt-5 text-[20px] text-center">
                Technical Skills
              </h1>
              <p className="text-[16px] pt-4 pb-4 text-center ">
                Master cutting-edge technologies and tools
                <br/> essential for modern software development. <br/>From 
                programming languages to development
                <br />
                frameworks, build a strong technical foundation.
              </p>

              <div className="flex justify-center">
                <div className="gap-[1rem]">
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>Advanced Programming Languages</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>Cloud computing platforms</p>
                  </div>
                  <div className="flex items-start gap-[1rem]">
                    <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                    <p>DevOps & Automation</p>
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

            <h1 className="font-medium mt-5 text-[20px] text-center">
              Problem Solving
            </h1>
            <p className="text-[16px] pt-4 pb-4 text-center">
              Develop critical thinking and analytical skills<br/> to tackle complex challenges. Learn structured <br/>approaches to efficient problem-solving and decision<br/>-making. Strengthen your ability to adapt and innovate.
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Analytical Thinking</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Strategic Planning</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Creative Solutions</p>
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

            <h1 className="font-medium mt-5 text-[20px] text-center">
              Professional Development
            </h1>
            <p className="text-[16px] pt-4 pb-4 text-center">
            Enhance your career prospects with essential<br/> workplace skills. Focus on leadership, communication,<br/> collaboration, problem-solving, adaptability, critical thinking, time management, teamwork, decision-making.
            </p>

            <div className="flex justify-center">
              <div className="gap-[1rem]">
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Leadership Training</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Communication Skills</p>
                </div>
                <div className="flex items-start gap-[1rem]">
                  <FaCheck className="block text-[16px] mt-1 text-[#8C52FF]" />
                  <p>Project Management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
