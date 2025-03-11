import "./style.css";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

const Internship = () => {
  return (
    <div className="container ">
      <h1 className="text-center text-4xl font-bold my-16">Why ByteUprise Internship</h1>

      <section className="flex flex-col md:flex-row items-center gap-16 mx-[20px] md:mx-[80px]">
        {/* Left Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl text-center md:text-left font-bold mb-4">Why ByteUprise</h2>
          <p className="text-lg text-center md:text-left">
            Fueling futures, empowering students—choose excellence, choose ByteUprise.
            <br className="hidden md:block" />
            Our platform goes beyond traditional learning, offering
            real-world internships, expert guidance, and a global community of passionate learners.
          </p>

          <p className="text-lg mt-4 text-center md:text-left">
            With ByteUprise, students gain hands-on experience, bridge the gap between
            <br className="hidden md:block" />
            theory and practice, and join a supportive environment dedicated to shaping
            <br className="hidden md:block" />
            the tech leaders of tomorrow.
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
