import React from "react";
import { FaAngleRight } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import "./style.css";
const Difference = () => {
  return (
    <div>
      <h2 className="compare">COMPARISON </h2>
      <h3 className="diff">ByteUprise Differentiator</h3>

      <div className="main-container ">
        <div className="inside-item">
          <div className="first-div">
            <h1>Features</h1>
            <hr className="custom-hr" />
            <div className="diff-card">
              <p>Learning Approach</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
              
            </div>

            <div className="diff-card">
              <p>Industry Alignment</p>
              <FaAngleRight style={{ color: "#8C52FF"}} />
            </div>

            <div className="diff-card">
              <p>Mentorship</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Certification</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Practical Experience</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Community Engagement</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Flexibility</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Skill Development</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Career Support</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Technology Integration</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Feedback Mechanism</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Accessibility</p>
              <FaAngleRight style={{ color: "#8C52FF" }} />
            </div>
          </div>
        </div>

        <div className="inside-item">
          <div className="first-div">
            <h1>ByteUprise Internship</h1>
            <hr className="custom-hr" />
            <div className="diff-card">
              <p>Real-world projects & internships</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Align with current industry trends</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Experience mentors available</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Recognized certification provide</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Emphasis on hands-on learning</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Active community for collaboration</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Flexible learning schedules</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Focus on developing practical skills</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Job placement assistance</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Utilize latest learning technologies</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>Regular feedback and assessments</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>

            <div className="diff-card">
              <p>user-friendly platform interface</p>
              <FaCheck style={{ color: "#8C52FF" }} />
            </div>
          </div>
        </div>

        <div className="inside-item">
          <div className="first-div cross">
            <h1>Other Platforms</h1>
            <hr className="custom-hr" />
            <div className="diff-card">
              <p>Traditional coursework & lectures</p>
              <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>May lag behind in industry relevance</p>
              <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Limited or no mentorship</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Limited certification option</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>More theoretical approach</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Limited community interaction</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Fixed course structures</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Emphasis on theoretical knowledge</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Limited career guidance</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Relies on traditional teaching method</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>Irregular or no feedback system</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>

            <div className="diff-card">
              <p>User interface may vary in usability</p>
             <FaXmark style={{ color: "#8C52FF", fontSize:"1rem"}}  />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Difference;
