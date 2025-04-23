import React from "react";
import "./style.css";

export default function Description() {
  return (
    <div className="md:px-[40px]">
      <section className="desc-container">
        <hr className="cutom-hr" />
        <h1 className="text-white py-1 lg:text-[60px] md:text-[50px] text-[32px] md:text-4xl">Description</h1>
        <p className="desc-para text-center md:text-left ">
        ₹24,999.00 ₹19,999.00 (Limited-Time Offer)

         Expand your business reach with a professional, feature-rich website. 
         Our Business Web Package is designed for small and medium-sized businesses that need a multi-page, 
         responsive website with lead generation tools, SEO optimization, and social media integration. 
         This package ensures a strong online presence that enhances credibility and drives growth.
        </p>

        <h2 className="feature">Business Website Development Package Key Features :</h2>
        <div className="feature-cont">
          <h3>1.Multi-Page Website</h3>
          <p>
          Get a well-structured website with separate pages for Home, About, Services, Contact, and more
          </p>

          <h3>2.Responsive & Modern Design</h3>
          <p>
          Your website will be fully optimized for desktop, tablet, and mobile devices.
          </p>

          <h3>3.Advanced SEO Optimization</h3>
          <p>
          Improve your search engine rankings and attract more customers.
          </p>

          <h3>4.Lead Generation Forms</h3>
          <p>
          Capture potential customer information through inquiry and contact forms.
          </p>

          <h3>5.CMS Integration</h3>
          <p>
          Easily update and manage your website content without coding knowledge.
          </p>

          <h3>Limited-Time-offer : &#8377; 7,999(Original Price:&#8377; 9,999)-$99 </h3>
          <p>
            Dont miss out this incredible offer to establish your online presence at a discounted rate.Take the first step toward a captivating website with our<br/>Business Web Package today!
          </p>
        </div>
      </section>
    </div>
  );
}
