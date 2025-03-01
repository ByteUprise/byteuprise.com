import React from "react";
import Head from "./Head";
import Card from "./Card";
import Library from "./Library";
import Webinar from "./Webinar";


export default function page() {
  return (
    <div className="overflow-x-hidden bg-black text-white">
      <Head />
      <Card />
      <Library />
      <Webinar />

    </div>
  );
}
