import "./style.css";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

const Internship = () => {
  return (
    <div className="container ">
<<<<<<< HEAD
      <h1 className="text-center text-[32px] md:text-[60px] font-bold my-16">Why ByteUprise Internship</h1>
=======
      <h1 className="text-center  lg:text-[70px] md:text-[60px] text-[40px] font-bold my-16">Why ByteUprise Internship</h1>
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47

      <section className="flex flex-col md:flex-row items-center gap-16 mx-[20px] md:mx-[80px]">
        {/* Left Content */}
        <div className="md:w-1/2">
          <h2 className="lg:text-[40px] text-[32px] text-center md:text-left font-bold mb-4">Why ByteUprise</h2>
          <p className="lg:text-[24px] md:text-[24px] text-[16px]   text-center md:text-left">
          Why ByteUprise

          Fueling futures, empowering students choose excellence, choose ByteUprise.
          Our platform goes beyond traditional learning, offering real-world internships, expert guidance, and a global community of passionate learners.
          With ByteUprise, students get practical experience, close the knowledge gap between theory and practice, and become part of a community committed to developing tomorrow&apos;s tech leaders.
          </p>

          

          {/* Why ByteUprise List */}
          <div className="mt-6 text-center md:text-left">
            <h3 className="text-2xl font-semibold">Why ByteUprise?</h3>
            <div className="mt-4 space-y-2">
              {[
                "MSME Certified",
                "Engaging Experiences",
                "Expert Guidance",
                "Community-Centric Approach",
                "International Interns",
                "Placements",
                "Live Projects",
              ].map((item, index) => (
                <div key={index} className="flex items-center ju space-x-2">
                  <FaCheck className="text-purple-600 mt-1" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/images/computer.png"
            alt="Illustration of a computer setup"
            height={600}
            width={500}
            priority
            className="w-full max-w-sm md:max-w-md"
          />
        </div>
      </section>
    </div>
  );
};

export default Internship;
