import React from "react";
import "./style.css";

export default function Description() {
  return (
    <div className="md:px-[40px]">
      <section className="desc-container">
        <hr className="cutom-hr" />
        <h1 className="text-white py-1 lg:text-[60px] md:text-[50px] text-[32px] md:text-4xl">Description</h1>
        <p className="desc-para text-center md:text-left ">
        ₹39,999.00 ₹34,999.00 (Limited-Time Offer)

           Scale your business with a high-performance, enterprise-grade website. 
           Our Enterprise Web Package is designed for large businesses and corporations that need a fully customized, scalable, and secure web solution. 
           This package includes advanced features like cloud hosting, API integrations, and enterprise-level security to ensure seamless business operations and growth.
        </p>

        <h2 className="feature">Enterprise Website Development Package Key Features :</h2>
        <div className="feature-cont">
          <h3>1.Custom Multi-Page Website</h3>
          <p>
          Get a fully tailored website with unlimited pages and dynamic functionalities.
          </p>

          <h3>2.Premium UI/UX Design</h3>
          <p>
          A professionally crafted, brand-aligned design that ensures a top-tier user experience.
          </p>

          <h3>3.Advanced SEO & Performance Optimization</h3>
          <p>
          Rank higher with AI-powered SEO strategies and fast-loading web pages.
          </p>

          <h3>4.Enterprise-Grade Security</h3>
          <p>
          SSL certification, firewalls, anti-DDoS protection, and regular security audits.
          </p>

          <h3>5.Cloud Hosting & CDN Integration</h3>
          <p>
          Enjoy high-speed performance with global content delivery and 99.9% uptime.
          </p>

          <h3>Limited-Time-offer : &#8377; 7,999(Original Price:&#8377; 9,999)-$99 </h3>
          <p>
            Dont miss out this incredible offer to establish your online presence at a discounted rate.Take the first step toward a captivating website with our<br/>Enterprise Web Package today!
          </p>
        </div>
      </section>
    </div>
  );
}
