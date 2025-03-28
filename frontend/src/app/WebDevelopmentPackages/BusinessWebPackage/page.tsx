import React from "react";

import "./style.css";

//import "./styles.css";

import Business from "./Business";
import Description from "./Description";
import RelatedProduct from "./RelatedProduct"; //

import Footer from "@/components/footer";


export default function page() {
  return <div  className="overflow-x-hidden">
  
    <Business/>
    <Description/>
    <RelatedProduct/>
    <Footer/>
  </div>;
}
