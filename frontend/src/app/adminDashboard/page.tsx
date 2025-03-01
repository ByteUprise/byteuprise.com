import React from "react";
import Card from "./Card";
import Cardss from "./Cardss"; 
import Header from "@/components/Header/Header";
import Footer from "@/components/footer"; 

export default function Page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      <Card />
      <Cardss />
      <Footer />
    </div>
  );
}
