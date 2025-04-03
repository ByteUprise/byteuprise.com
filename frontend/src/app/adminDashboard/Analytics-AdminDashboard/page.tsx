import React from "react";
import Card from "./Card";
import Cardss from "./Cardss";
import Navigation from '../admin_payment/navigation'; 

export default function Page() {
  return (
    // update
    <div className="bg-black text-white overflow-x-hidden">
      
      <Card />
      <Navigation />
      <Cardss />
    </div>
  );
}
