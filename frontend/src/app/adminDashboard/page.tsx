import React from "react";
import Card from "./Card";
import Cardss from "./Cardss"; 
import Header from "@/components/Header/Header";
import Footer from "@/components/footer"; 
import Head from "./Head";

export default function Page() {
  return (
    // update
    <div className="bg-black text-white overflow-x-hidden">
      {/* <Header /> */}
      {/* <Card /> */}
      <Head/>
      <Cardss />
      {/* <Footer /> */}
    </div>
  );
}
