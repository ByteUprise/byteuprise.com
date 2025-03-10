import "./style.css";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";
const Internship = () => {
  return (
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
          </p>
          <div className="title">
            <h3 className="head-2"style={{fontSize:"30px"}}>Why ByteUprise?</h3>
            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF"  , marginTop:"10px"}} />
              <p>MSME Certified</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" ,marginTop:"10px" }} />
              <p>Engaging Experiences</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" , marginTop:"10px"}} />
              <p>Expert Guidance</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" ,marginTop:"10px"}} />
              <p>Community-Centric Approach</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" ,marginTop:"10px"}} />
              <p>International Interns</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF",marginTop:"10px" }} />
              <p>Placements</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF",marginTop:"10px" }} />
              <p>Live Projects</p>
            </div>
          </div>
        </div>
        <div className="item">
          <div className="">
            <Image src="/images/computer.png" alt="computer-img" height={600} width={500} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Internship;
