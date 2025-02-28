import React from "react";
import Card from "./Card";
import Blogsuser from "./Blogsuser"; 
import Footer from "@/components/footer"; 

export default function Page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Card />
      <Blogsuser />
      <Footer />
    </div>
  );
}
