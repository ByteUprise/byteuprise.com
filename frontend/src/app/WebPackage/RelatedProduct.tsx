import React from "react";
import "./style.css";

export default function RelatedProduct() {
  return (
    <div>
      <h2 className="prod-head">Related Product</h2>
      <section className="product">
        
        <div className="card">
          <img src="images/card-img.png"/>
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="read-btn">
            <button >
              Read More
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png"/>
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="read-btn">
            <button>
              Read More
            </button>
          </div>
        </div>

        <div className="card">
          <img src="images/card-img.png"/>
          <p>Business Web Package</p>
          <p>&#8377;19,999.00</p>
          <div className="read-btn">
            <button>
              Read More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
