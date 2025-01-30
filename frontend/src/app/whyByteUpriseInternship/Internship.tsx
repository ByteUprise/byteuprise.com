import "./style.css";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";
const Internship = () => {
  return (
    <>
      <h1 className="head">Why ByteUprise Internship</h1>
      <section className="container">
        <div className="item div1">
          <h2 className="heading text-xl">Why ByteUprise</h2>
          <p className="p1">
            Fueling futures , empowering students choose excellence , choose
            ByteUprise.
            <br />
            Choose ByteUprise for an unparalleled tech education experience.
            <br />
            Our dynamic platform goes beyond traditional learning, offering
            real-world
            <br /> internships, expert guidance, and a global community of
            passionate learners.
          </p>

          <p className="p2">
            with ByteUprise , student gain hand on experience , bridge teh gap
            between <br /> theory and practice , and join a supportive
            environment dedicated to shaping <br /> the tech leaders of
            tomorrow. elevate your education , ignite your aspirations,
            <br /> and choose ByteUprise for a transformative journey into the
            heart of technology.
          </p>
          <div className="title">
            <h3 className="head-2">Why ByteUprise?</h3>
            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>MSME Certified</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>Engaging Experiences</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>Expert Guidance</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>Community-Centric Approach</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>International Interns</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>Placements</p>
            </div>

            <div className="check-div">
              <FaCheck style={{ color: "#8C52FF" }} />
              <p>Live Projects</p>
            </div>
          </div>
        </div>
        <div className="item">
          <div className="image">
            <Image src="/images/computer.png" alt="computer-img" height={400} width={400} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Internship;
