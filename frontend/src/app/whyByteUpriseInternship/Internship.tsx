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
          <p className="p1 text-center md:text-left" style={{fontSize:"20px"}}>
            Fueling futures , empowering students choose excellence , choose
            ByteUprise.
            <br className="hidden md:block"/>
            Choose ByteUprise for an unparalleled tech education experience.
            <br className="hidden md:block"/>
            Our dynamic platform goes beyond traditional learning, offering
            real-world
            <br className="hidden md:block" /> internships, expert guidance, and a global community of
            passionate learners.
          </p>

          <p className="p2  text-center md:text-left"style={{fontSize:"20px"}}>
            with ByteUprise , student gain hand on experience , bridge teh gap
            between <br className="hidden md:block" /> theory and practice , and join a supportive
            environment dedicated to shaping <br className="hidden md:block" /> the tech leaders of
            tomorrow. elevate your education , ignite your aspirations,
            <br /> and choose ByteUprise for a transformative journey into the
            heart of technology.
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
