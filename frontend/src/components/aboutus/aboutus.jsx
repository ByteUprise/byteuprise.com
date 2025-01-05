import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="about-container">
      <h1 className="about-heading">Learn More About Us</h1>
      <div className="about-content">
        {/* Text Section */}
        <div className="about-text">
          <h2 className="about-subheading">Quick Links</h2>
          <p>
            At ByteUprise, we’re a dedicated team with a passion for innovation,
            providing expert solutions in core areas such as UX/UI design and
            software development. We work closely with clients to bring their
            visions to life, redefining standards in the technology industry.
          </p>
          <p>
            We believe in fostering strong, collaborative relationships with
            our clients and stakeholders, working side-by-side to achieve their
            goals. Our focus is on delivering exceptional results and driving
            innovation in everything we do.
          </p>
          <button className="about-button" onClick={() => alert("Learn more about us!")}>
            Read More
          </button>
        </div>

        {/* Image Section */}
        <div className="about-image-container">
          <img
            src="/assets/teamImage.jpg"
            alt="Team working together"
            className="about-image"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
