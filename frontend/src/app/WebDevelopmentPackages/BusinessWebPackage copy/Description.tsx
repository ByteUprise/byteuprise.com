import React from "react";
import "../style.css";

export default function Description() {
  return (
    <div className="md:px-[40px]">
      <section className="desc-container">
        <hr className="cutom-hr" />
        <h1 className="desc text-[32px] md:text-4xl">Description</h1>
        <p className="desc-para text-center md:text-left ">
        ₹24,999.00 ₹19,999.00 (Limited-Time Offer)

         Expand your business reach with a professional, feature-rich website. 
         Our Business Web Package is designed for small and medium-sized businesses that need a multi-page, 
         responsive website with lead generation tools, SEO optimization, and social media integration. 
         This package ensures a strong online presence that enhances credibility and drives growth.
        </p>

        <h2 className="feature">Starter Website Development Package Key Features :</h2>
        <div className="feature-cont">
          <h3>1.Page Website</h3>
          <p>
            Create a concise at compelling with single-page website that
            delievers your message effectively
          </p>

          <h3>2.Responsive Design</h3>
          <p>
            Ensure your website looks stunning and functions seamlessly across various devices providing a great user experience for your visitors
          </p>

          <h3>3.Basic SEO Optimization</h3>
          <p>
            Lay the foundation for online visibility with basic Search Engine Optimization(SEO) to help your website rank better on search engines
          </p>

          <h3>4.Contact Form Integration</h3>
          <p>
            Enable easy communication with your audience by integrating a contact form allowing visitors to react out to you effortlessly
          </p>

          <h3>5.Social Media Integration</h3>
          <p>
            Leverage the power of social media by seamlessly integrating your social profiles with your website , fostring engagement and expanding your online presence
          </p>

          <h3>Limited-Time-offer : &#8377; 7,999(Original Price:&#8377; 9,999)-$99 </h3>
          <p>
            Dont miss out this incredible offer to establish your online presence at a discounted rate.Take the first step toward a captivating website with our<br/>Starter Web Package today!
          </p>
        </div>
      </section>
    </div>
  );
}
