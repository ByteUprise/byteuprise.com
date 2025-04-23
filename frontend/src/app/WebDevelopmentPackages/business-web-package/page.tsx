import React from "react";

import "./style.css";


import StarterWebPackageCards from '../starter-web-package/card';

import Business from "./Business";
import Description from "./Description";
// import RelatedProduct from "./RelatedProduct"; //

import Footer from "@/components/footer";


export default function page() {
  return <div  className="overflow-x-hidden">
  
    <Business/>
    <Description/>
    {/* <RelatedProduct/> */}
    <StarterWebPackageCards />
    <Footer/>
  </div>;
}
