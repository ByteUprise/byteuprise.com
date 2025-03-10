import "./style.css";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

const Internship = () => {
  return (
<<<<<<< HEAD
    <>
      <h1 className="head">Why ByteUprise Internship</h1>
      <section className="container">
        <div className="item div1">
          <h2 className="heading" style={{fontSize:"50px" , fontWeight:"700"}}>Why ByteUprise</h2>
          <p className="p1 md:text-left" style={{ textAlign: "justify", fontSize: "20px" }}>
                A ByteUprise internship is your platform to real-world experience in tech, innovation,
                and business growth. Whatever your frame as a developer, designer,
                or marketer, this program is built around the skills and opportunities you need
                to become a professional. Skill acquisition, extensive training in the latest
                technologies, and brainstorming with professionals in a vibrant environment sums
                up the byteUprise internship.
          </p>

          <p className="p2   md:text-left"style={{ textAlign: "justify",fontSize:"20px"}}>
                 ByteUprise's goal is to make technology people
                successful in their real life and to give apprentices an idea of career. 
                This provides students with the chance to work on real industry projects, 
                thus they get the opportunity to build a solid case study and one with the 
                solution to the problem. Include, thus, the completed project in your resume 
                and thus, demonstrate your ability to do a task well. 
                Take part in ByteUprise and soar beyond your rivals!
=======
    <div className="container mx-auto px-4">
      <h1 className="text-center text-4xl font-bold my-8">Why ByteUprise Internship</h1>

      <section className="flex flex-col md:flex-row items-center gap-8">
        {/* Left Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Why ByteUprise</h2>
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
>>>>>>> b2db1446083dba7c7d7913fb284503f87b4de59b
          </p>

          {/* Why ByteUprise List */}
          <div className="mt-6">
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
                <div key={index} className="flex items-center space-x-2">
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
