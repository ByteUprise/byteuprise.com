import React from "react";
import Hero from "./Hero";
import Card from "./Card";
import Journey from "./Journey";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header/>
      <Hero />
      <Card />
      <Journey />
      <Footer/>
    </div>
  );
}
