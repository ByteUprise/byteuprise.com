import React from "react";
import IntershipQue from "./IntershipQue";
import ServicesQue from "./ServicesQue";
import Difference from "./Difference";

import Header from "@/components/Header/Header";
import Footer from "@/components/footer";





export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header/>
      <IntershipQue />
      <ServicesQue />
      <Difference />
      <Footer/>
    </div>
  );
}
