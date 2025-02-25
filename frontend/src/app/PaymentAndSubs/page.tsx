import React from "react";
import Card from "./Card";
import Invoice from "./Invoice";
import Subscription from "./Subscription";

import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header/>
      <Card />
      <Invoice />
      <Subscription />
      <Footer/>
    </div>
  );
}
