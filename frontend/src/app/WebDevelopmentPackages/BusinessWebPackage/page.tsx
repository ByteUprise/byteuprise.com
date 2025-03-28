import React from "react";
<<<<<<< HEAD:frontend/src/app/WebDevelopmentPackages/BusinessWebPackage/page.tsx
import "./style.css";
=======
import "./styles.css";
>>>>>>> 8366ba9 (modifeid package):frontend/src/app/WebDevelopmentPackages/BusinessWebPackage copy/page.tsx
import Business from "./Business";
import Description from "./Description";
import RelatedProduct from "./RelatedProduct";

import Footer from "@/components/footer";


export default function page() {
  return <div  className="overflow-x-hidden">
  
    <Business/>
    <Description/>
    <RelatedProduct/>
    <Footer/>
  </div>;
}
