import React from "react";
import "./style.css";
import Enterprise from "./Enterprise";
import Description from "./Description";
// import RelatedProduct from "./RelatedProduct";
import StarterWebPackageCards from '../starter-web-package/card';
import Footer from "@/components/footer";


export default function page() {
  return <div  className="overflow-x-hidden">
  
    <Enterprise/>
    <Description/>
    {/* <RelatedProduct/> */}
    <StarterWebPackageCards />
    <Footer/>
  </div>;
}
