import React from "react";
import "./style.css";
const Card = () => {
  return (
    <>
      <div className="card-div mb-[100px]">
        <div className="price-card">
          <div className="card-1">
            <h1 className="head-text">299</h1>
            <p className="para">Success in getting happy customer</p>
          </div>

          <div className="card-1">
            <h1 className="head-text">25</h1>
            <p className="para">Thousand of successfull business</p>
          </div>

          <div className="card-1">
            <h1 className="head-text">120</h1>
            <p className="para">Total clients who love byteUprise</p>
          </div>

          <div className="card-1">
            <h1 className="head-text">5</h1>
            <p className="para">Stars reviews given by satisfied clients</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
