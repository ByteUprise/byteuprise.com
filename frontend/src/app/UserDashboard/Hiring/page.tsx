import React from "react";
import Head from "./Head";
import Card from "./Card";
import JobCard from "./JobCard";
import Applications from "./Applications";

import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      <Head />
      <Card />
      <JobCard />
      <Applications />
      <Footer />
    </div>
  );
}
