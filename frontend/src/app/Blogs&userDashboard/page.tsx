import React from "react";
import Card from "./Card";
import Blogsuser from "./Blogsuser"; 
import Header from "@/components/Header/Header";
import Footer from "@/components/footer"; 

export default function Page() {
  return (
      //  update

    <div className="bg-black text-white overflow-x-hidden">
      
      {/* <Header /> */}
      <Card />
      <Blogsuser />
      {/* <Footer /> */}
    </div>
  );
}
