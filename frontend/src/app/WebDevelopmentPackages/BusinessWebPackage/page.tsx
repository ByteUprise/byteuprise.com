import React from "react";

import "./style.css";

<<<<<<< HEAD
// import "./styles.css";
=======
//import "./styles.css";
>>>>>>> 553c9da471c8025bdedc82549c931d37c8b80783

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
