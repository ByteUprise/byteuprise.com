import React from "react";
import Head from "./Head";
import Card from "./Card";
import Internship from "./Internship";
import Footer from "@/components/footer";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Head />
      <Card />
      <Internship />
      <Footer/>
    </div>
  );
}
