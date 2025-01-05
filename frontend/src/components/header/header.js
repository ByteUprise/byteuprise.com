import React from "react";
import "./AboutUs.css";
import teamImage from "/public/assets/teamImage.jpg"; // Replace with your image file path

const AboutUs = () => {
  return (
    <section className="about-container">
      <h1 className="about-heading">Learn More About Us</h1>
      <div className="about-content">
        <div className="about-text">
          <h2 className="about-subheading">Quick Links</h2>
          <p>
            At ByteUprise, we’re a dedicated team with a passion for innovation,
            providing expert solutions in core areas/services, e.g., UX/UI
            design, software development. We work closely with clients to bring
            their visions to life, redefining standards in [industry/field].
            Join us as we shape a future where creativity meets excellence.
          </p>
          <p>
            We believe in fostering strong, collaborative relationships with
            our clients and stakeholders, working side-by-side to achieve their
            goals. With a focus on [mention your core areas or services, e.g.,
            UX/UI design, software development, etc.].
          </p>
          <button className="about-button">Read More</button>
        </div>
        <div className="about-image-container">
          <img src={teamImage} alt="Team working together" className="about-image" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
