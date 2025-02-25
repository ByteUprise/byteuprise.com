import React from "react";
import Head from "./Head";
import Card from "./Card";
import Library from "./Library";
import Webinar from "./Webinar";

import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

export default function page() {
  return (
    <div className="overflow-x-hidden bg-black text-white">
      <Header />
      <Head />
      <Card />
      <Library />
      <Webinar />
      <Footer />
    </div>
  );
}
