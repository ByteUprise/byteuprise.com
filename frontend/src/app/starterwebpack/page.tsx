import React from "react";
import "../../styles/webpack.css";

export default function webpack() {
  return (
    <div className="container">
      <div className="flex-item div1">
        <h1>
          Starter Web <br />
          Package
        </h1>
      </div>
      <div className="flex-item div2">
        <div className="img_div">
          <img src="images/rectangle.png" alt="Rectangle" className="image" />
        </div>
      </div>
    </div>
  );
}
