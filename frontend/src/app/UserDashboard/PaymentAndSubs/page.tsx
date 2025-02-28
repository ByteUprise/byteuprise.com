import React from "react";
import Card from "./Card";
import Invoice from "./Invoice";
import Subscription from "./Subscription";


export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Card />
      <Invoice />
      <Subscription />
    </div>
  );
}
