import React from "react";
import Starter from "./Starter";
import Description from "./Description";
import RelatedProduct from "./RelatedProduct";

import Footer from "@/components/footer";


export default function page() {
  return <div >
     
    <Starter/>
    <Description/>
    <RelatedProduct/>
    <Footer/>
  </div>;
}
