import React from "react";
import Head from "./Head";
import Card from "./card";
import JobCard from "./job";
import Applications from "./application";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Head />
      <Card />
      <JobCard />
      <Applications />
    </div>
  );
}
